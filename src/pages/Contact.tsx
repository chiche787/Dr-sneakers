import { Mail, MessageSquare, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-6">
            Get in Touch
          </h1>
          <p className="text-gray-400 text-lg">
            Have a question about a drop? Need help with an order? Our team is here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-brand-gray p-8 border border-white/5 flex flex-col items-center text-center">
              <MessageSquare className="w-8 h-8 text-brand-neon mb-4" />
              <h3 className="font-bold uppercase tracking-wider mb-2">WhatsApp Support</h3>
              <p className="text-gray-400 text-sm mb-4">Fastest response time. Available 24/7.</p>
              <button className="text-brand-neon font-bold uppercase tracking-wider text-sm hover:text-white transition-colors">
                Chat Now
              </button>
            </div>
            
            <div className="bg-brand-gray p-8 border border-white/5 flex flex-col items-center text-center">
              <Mail className="w-8 h-8 text-brand-neon mb-4" />
              <h3 className="font-bold uppercase tracking-wider mb-2">Email Us</h3>
              <p className="text-gray-400 text-sm mb-4">For general inquiries and support.</p>
              <a href="mailto:support@aerokicks.com" className="text-brand-neon font-bold uppercase tracking-wider text-sm hover:text-white transition-colors">
                support@aerokicks.com
              </a>
            </div>

            <div className="bg-brand-gray p-8 border border-white/5 flex flex-col items-center text-center">
              <MapPin className="w-8 h-8 text-brand-neon mb-4" />
              <h3 className="font-bold uppercase tracking-wider mb-2">Flagship Store</h3>
              <p className="text-gray-400 text-sm">
                123 Innovation Drive<br/>
                Neo Tokyo, NT 10001
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-brand-gray p-8 md:p-12 border border-white/5">
            <h2 className="text-2xl font-display font-bold uppercase tracking-wider mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">First Name</label>
                  <input type="text" className="w-full bg-brand-dark border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-brand-dark border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-brand-dark border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Order Number (Optional)</label>
                <input type="text" className="w-full bg-brand-dark border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Message</label>
                <textarea rows={5} className="w-full bg-brand-dark border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"></textarea>
              </div>
              <button className="w-full bg-brand-neon text-black font-bold uppercase tracking-wider py-4 hover:bg-white transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
