import { Target, TrendingUp, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight mb-6">
            Pioneering Media <span className="text-indigo-400">Procurement</span>
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
            We are India's most trusted independent media brokers, specializing in the complex Tamil Nadu regional market and beyond.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 md:order-1">
             <img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1200&auto=format&fit=crop" alt="Corporate Meeting" className="rounded-3xl shadow-2xl border border-slate-100" />
          </div>
          <div className="order-1 md:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Our Mission
            </div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 mb-6 tracking-tight">
              Demystifying Media Buying in India.
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Navigating the landscape of traditional and premium digital media is daunting. Large media networks have strict requirements, heavily inflated rate cards, and complex booking procedures. 
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              We act solely as your broker and advocate. You tell us your target audience and budget; we source the best placements, negotiate standard "rack rates" down to true market value on your behalf, and handle all the procurement logistics.
            </p>
          </div>
        </div>

        {/* Stats / Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-slate-200">
          <div className="text-center">
            <div className="font-display font-extrabold text-4xl md:text-5xl text-indigo-600 mb-2">500+</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Media Partners</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-4xl md:text-5xl text-indigo-600 mb-2">₹1B+</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Ad Spend Managed</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-4xl md:text-5xl text-indigo-600 mb-2">29</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">States Covered</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-4xl md:text-5xl text-indigo-600 mb-2">10+</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Years Experience</div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-50 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 mb-6 tracking-tight">
            Ready to scale your visibility?
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Let's discuss how we can secure premium inventory for your next big campaign.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-600 transition-all shadow-lg active:scale-95 text-lg">
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
