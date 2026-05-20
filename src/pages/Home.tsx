import { motion } from 'motion/react';
import { MonitorPlay, MapPin, Newspaper, ArrowRight, Radio, LayoutGrid, CheckCircle2, Code, Search, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pb-20 md:pt-12 md:pb-32 overflow-hidden px-6 md:px-12 max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
        
        <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-start gap-6 lg:col-span-7"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-sm font-bold text-slate-800 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
              Pan-India & Tamil Nadu Regional Specialists
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl leading-none tracking-tight text-slate-900">
              Dominate the <span className="text-indigo-600">Indian Media</span> Landscape.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
              From Satellite TV and prime Chennai hoardings to leading National and Vernacular dailies. We secure the best placements and rates for your brand across India.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-4 pt-4">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 active:scale-95">
                Start Your Campaign <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-slate-900 hover:bg-slate-200 transition-colors active:scale-95">
                Explore Mediums
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block lg:col-span-5"
          >
            <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden shadow-2xl bg-indigo-900 flex flex-col justify-end">
              <div className="absolute inset-0 opacity-50 mix-blend-overlay" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1596484552834-8c46fb6d713c?q=80&w=1200&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-900/40 to-transparent" />
              
              <div className="relative z-10 w-full p-8 flex flex-col gap-5">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-lg flex items-center gap-4 shrink-0 transition-transform hover:-translate-y-1">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600"><MonitorPlay className="w-6 h-6" /></div>
                  <div>
                    <div className="text-slate-900 font-bold">TV Prime Slot</div>
                    <div className="text-indigo-600 text-xs font-bold uppercase tracking-wider">High Regional Reach</div>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-lg flex items-center gap-4 shrink-0 translate-x-6 transition-transform hover:translate-x-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600"><MapPin className="w-6 h-6" /></div>
                  <div>
                    <div className="text-slate-900 font-bold">Mount Road Hoarding</div>
                    <div className="text-indigo-600 text-xs font-bold uppercase tracking-wider">Premium Traffic View</div>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-lg flex items-center gap-4 shrink-0 transition-transform hover:-translate-y-1">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600"><Newspaper className="w-6 h-6" /></div>
                  <div>
                    <div className="text-slate-900 font-bold">News paper Front page</div>
                    <div className="text-indigo-600 text-xs font-bold uppercase tracking-wider">Mass Circulation Secured</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="border-y border-slate-200 bg-white py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">Leading Networks</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <h3 className="text-2xl font-display font-bold">Sun Network</h3>
            <h3 className="text-2xl font-display font-bold">Star Vijay</h3>
            <h3 className="text-2xl font-display font-bold">The Hindu Group</h3>
            <h3 className="text-2xl font-display font-bold">Daily Thanthi</h3>
            <h3 className="text-2xl font-display font-bold">Hotstar</h3>
            <h3 className="text-2xl font-display font-bold">Radio City</h3>
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 mb-4 tracking-tight">
                Our Advertising Coverage
              </h2>
              <p className="text-lg text-slate-600">
                We provide end-to-end media procurement across traditional and digital formats.
              </p>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-wider text-sm">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <MonitorPlay />, title: "Satellite TV", desc: "Prime-time commercials on leading broadcasters." },
              { icon: <Newspaper />, title: "Print Media", desc: "Front page and premium insertions in top dailies." },
              { icon: <MapPin />, title: "Hoardings & OOH", desc: "Strategic billboard placements in high-traffic junctions." },
              { icon: <Code />, title: "Web Development", desc: "Custom, high-performance websites and scalable e-commerce solutions." },
              { icon: <Search />, title: "SEO Strategy", desc: "Search engine optimization and data-driven digital ad campaigns." },
              { icon: <Smartphone />, title: "Mobile Apps", desc: "Native and cross-platform digital experiences for iOS and Android." }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Value Prop */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-600 translate-x-4 translate-y-4 rounded-3xl" />
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop" alt="Marketing Strategy" className="relative rounded-3xl shadow-xl border border-slate-100 z-10" />
          </div>
          <div className="lg:pl-8">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-900 mb-6 tracking-tight">
              Why partner with a Media Broker?
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Negotiating with massive media conglomerates in India requires leverage and insider knowledge. Standard "rate cards" are often heavily inflated.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "We operate on a transparent commission model.",
                "Direct ties with regional giants in Tamil Nadu.",
                "Access to normally inaccessible prime ad spots.",
                "Heavily negotiated rates saving you budget."
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-indigo-600 shrink-0" />
                  <span className="text-slate-700 font-medium">{point}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors inline-flex items-center gap-2 uppercase tracking-wider text-sm">
              Discover Our Approach <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-6 tracking-tight">
              How We Execute
            </h2>
            <p className="text-lg text-slate-400">
              A streamlined process designed to get your brand maximum visibility with minimum friction.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-800" />
            {[
              { step: "01", title: "Consultation", desc: "We analyze your audience, goals, and budget." },
              { step: "02", title: "Media Planning", desc: "We map out the ideal mix of TV, Print, and OOH." },
              { step: "03", title: "Negotiation", desc: "We secure premium spots at wholesale rates." },
              { step: "04", title: "Execution", desc: "We manage placements, tracking, and reporting." }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-2xl font-bold font-display text-indigo-400 mb-6 shadow-xl">
                  {item.step}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white mb-6 tracking-tight">
            Ready to scale your visibility?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Get your brand featured on prime-time TV, front-page news, or the busiest intersections in India.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-indigo-600 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all shadow-xl active:scale-95 text-lg">
              Get a Proposal <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/packages" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-white border border-indigo-400 hover:bg-indigo-700 transition-colors active:scale-95 text-lg">
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
