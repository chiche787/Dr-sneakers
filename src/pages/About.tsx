import { motion } from 'motion/react';

export function About() {
  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-6">
            The <span className="text-brand-neon">Aero</span> Story
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Born in the streets, engineered for the future. We believe that footwear should be an extension of your ambition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80" 
              alt="Craftsmanship" 
              className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-display font-bold uppercase tracking-wider">Uncompromising Craftsmanship</h2>
            <p className="text-gray-400 leading-relaxed">
              Every pair of AEROKICKS is constructed using aerospace-grade materials combined with traditional cobbling techniques. We don't just make shoes; we engineer performance equipment for the urban environment.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Our proprietary energy-return sole was developed over three years, testing thousands of compounds to find the perfect balance of impact absorption and responsive feedback.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-brand-gray p-8 border border-white/5">
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-brand-neon">Innovation</h3>
            <p className="text-gray-400 text-sm">Pushing the boundaries of material science to create lighter, stronger, and more comfortable footwear.</p>
          </div>
          <div className="bg-brand-gray p-8 border border-white/5">
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-brand-neon">Sustainability</h3>
            <p className="text-gray-400 text-sm">Committed to zero-waste manufacturing and utilizing recycled ocean plastics in our core lineup.</p>
          </div>
          <div className="bg-brand-gray p-8 border border-white/5">
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-brand-neon">Community</h3>
            <p className="text-gray-400 text-sm">Supporting local artists and athletes through our foundation, giving back to the streets that inspired us.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
