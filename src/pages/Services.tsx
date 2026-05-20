import { motion } from 'motion/react';
import { Newspaper, MonitorPlay, MapPin, Radio, LayoutGrid, Code, Search, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    icon: <MonitorPlay className="w-8 h-8" />,
    title: "Satellite Television",
    target: "Mass Reach",
    description: "Secure prime-time commercial slots during hit serials and blockbusters on Sun TV, Star Vijay, Zee Tamil, and top national broadcasters."
  },
  {
    icon: <Newspaper className="w-8 h-8" />,
    title: "Print Media",
    target: "High Trust & Authority",
    description: "Premium half-page, full-page, and front-page insertions in Daily Thanthi, Dinamalar, The Hindu, Times of India, and leading regional magazines."
  },
  {
    icon: <MapPin className="w-8 h-8" />,
    title: "OOH & Hoardings",
    target: "Hyper-Local Dominance",
    description: "Strategic Out-Of-Home billboard and hoarding bookings at prime junctions across Chennai, Coimbatore, Madurai, Trichy, and major Indian metros."
  },
  {
    icon: <Radio className="w-8 h-8" />,
    title: "FM Radio Broadcasting",
    target: "Commuter Audience",
    description: "High-frequency radio jingles and RJ-mentions on top radio networks like Suryan FM, Radio City, Big FM, and Hello FM."
  },
  {
    icon: <LayoutGrid className="w-8 h-8" />,
    title: "OTT & Digital Streaming",
    target: "Targeted Viewership",
    description: "Programmatic and direct ad placements on Hotstar, SunNXT, Zee5, and JioCinema during high-traffic events like IPL and movie premieres."
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Web Development",
    target: "Digital Presence",
    description: "Custom, high-performance websites, e-commerce platforms, and conversion-optimized landing pages tailored to your brand."
  },
  {
    icon: <Search className="w-8 h-8" />,
    title: "SEO & Digital Strategy",
    target: "Search Visibility",
    description: "Search engine optimization and programmatic digital campaigns to ensure your brand is consistently discovered online."
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile App Development",
    target: "Mobile Engagement",
    description: "Native and cross-platform mobile application development for engaging experiences on iOS and Android platforms."
  }
];

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Services() {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-indigo-950 text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight mb-6">
              Our Advertising <span className="text-indigo-400">Services</span>
            </h1>
            <p className="text-xl text-indigo-100/80 leading-relaxed max-w-2xl">
              We leverage our extensive media connections across India to place your brand directly in front of your ideal demographic.
            </p>
          </div>
          <div className="flex-1 w-full relative">
            <img 
              src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1000&auto=format&fit=crop" 
              className="rounded-3xl shadow-2xl scale-x-[-1]"
              alt="Media Operations"
            />
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="pt-24 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service, index) => (
            <motion.div 
              key={index}
              variants={item}
              className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-xl hover:border-indigo-300 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">{service.title}</h3>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-4 bg-indigo-50 inline-block px-3 py-1 rounded-full w-fit">
                {service.target}
              </div>
              <p className="text-slate-600 leading-relaxed text-sm flex-1">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <Link to="/packages" className="inline-flex items-center justify-center px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-indigo-600 transition-all shadow-lg">
            See Our Media Packages
          </Link>
        </div>
      </section>
    </div>
  );
}
