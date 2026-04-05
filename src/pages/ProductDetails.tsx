import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Truck, ShieldCheck, RotateCcw, Heart, Check } from 'lucide-react';
import { products } from '../data/products';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isAdded, setIsAdded] = useState(false);
  
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    addToCart(product, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-square bg-brand-gray overflow-hidden group"
            >
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-zoom-in"
              />
              {product.stock > 0 && product.stock <= 5 && (
                <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3">
                  Only {product.stock} left
                </div>
              )}
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "aspect-square bg-brand-gray overflow-hidden border-2 transition-colors",
                    selectedImage === idx ? "border-brand-neon" : "border-transparent hover:border-white/30"
                  )}
                >
                  <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-brand-neon text-sm font-bold uppercase tracking-wider">{product.category}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-brand-neon text-brand-neon" />
                  <span className="text-sm font-bold">{product.rating}</span>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 text-2xl">
                <span className="font-bold">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-gray-500 line-through">${product.originalPrice}</span>
                )}
              </div>
            </div>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold uppercase tracking-wider text-sm">Color</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-10 h-10 rounded-full border-2 transition-all",
                      selectedColor === color ? "border-brand-neon scale-110" : "border-transparent hover:scale-110"
                    )}
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold uppercase tracking-wider text-sm">Select Size (US)</span>
                <button className="text-sm text-gray-400 underline hover:text-white transition-colors">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "py-3 border text-sm font-medium transition-all",
                      selectedSize === size 
                        ? "border-brand-neon bg-brand-neon text-black" 
                        : "border-white/10 hover:border-white text-gray-300"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-12">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={cn(
                  "flex-1 font-bold uppercase tracking-wider py-4 px-8 transition-all flex items-center justify-center gap-2",
                  product.stock === 0 
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : isAdded 
                      ? "bg-white text-black" 
                      : "bg-brand-neon text-black hover:bg-white"
                )}
              >
                {product.stock === 0 ? 'Out of Stock' : isAdded ? <><Check className="w-5 h-5" /> Added</> : 'Add to Cart'}
              </button>
              <button 
                onClick={() => toggleWishlist(product.id)}
                className="w-14 h-14 border border-white/10 flex items-center justify-center hover:border-brand-neon hover:text-brand-neon transition-colors"
              >
                <Heart className={cn("w-6 h-6", isWishlisted && "fill-brand-neon text-brand-neon")} />
              </button>
            </div>

            {/* Trust Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-white/10">
              <div className="flex items-start gap-3">
                <Truck className="w-6 h-6 text-brand-neon shrink-0" />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Free Shipping</h4>
                  <p className="text-xs text-gray-400">On all orders over $200</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-6 h-6 text-brand-neon shrink-0" />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Free Returns</h4>
                  <p className="text-xs text-gray-400">Within 30 days of delivery</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-brand-neon shrink-0" />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider mb-1">2 Year Warranty</h4>
                  <p className="text-xs text-gray-400">Guarantee on all materials</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
