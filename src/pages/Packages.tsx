import { CheckCircle2, Building2, Map, Globe, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const PACKAGES = [
  {
    icon: <Map className="w-8 h-8" />,
    name: "Tamil Nadu Regional Hub",
    target: "Statewide Dominance",
    description: "Perfect for brands looking to establish a stronghold in the Tamil ecosystem.",
    features: [
      "Regional Newspaper Dailies (Half Page)",
      "Strategic Hoardings in Chennai/CBE/Madurai",
      "Regional FM Radio Campaigns",
      "Prime-time Regional TV Spots",
      "Campaign Performance Tracking"
    ],
    price: "Custom Quote",
    highlight: false
  },
  {
    icon: <Globe className="w-8 h-8" />,
    name: "Pan-India Expansion",
    target: "National Visibility",
    description: "Scale your presence across multiple states seamlessly.",
    features: [
      "Multi-state Print Syndication",
      "Prime Transit & Airport Advertising",
      "National TV & News Broadcasters",
      "Premium OTT Platform Placements",
      "Dedicated Media Buyer & Strategist"
    ],
    price: "Custom Quote",
    highlight: true
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    name: "Hyper-Local Activation",
    target: "Emerging Businesses",
    description: "City-specific targeting for high-impact brand launches.",
    features: [
      "Local Editions of Print Media",
      "Auto-rickshaw & Bus Back Panels",
      "Local City FM Spot-buys",
      "Strategic Local Hoardings",
      "ROI Reporting"
    ],
    price: "Custom Quote",
    highlight: false
  },
  {
    icon: <Code className="w-8 h-8" />,
    name: "Digital Transformation",
    target: "Tech-Forward Brands",
    description: "End-to-end digital enablement and technology infrastructure for online dominance.",
    features: [
      "Custom Website Development",
      "E-commerce & App Development",
      "Advanced SEO Optimization",
      "Digital Marketing Campaigns",
      "Analytics & Performance Tracking"
    ],
    price: "Custom Quote",
    highlight: false
  }
];

export default function Packages() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-display font-extrabold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tight">
          Campaign <span className="text-indigo-600">Tiers</span>
        </h1>
        <p className="text-lg text-slate-600">
          Choose the scale of your ambition. We customize the actual ad mix based on your industry and goals. As pure-play media brokers, we only charge a fixed, transparent commission on the heavily negotiated rates we secure for you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PACKAGES.map((pkg, index) => (
          <div 
            key={index}
            className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col ${
              pkg.highlight 
                ? 'bg-gradient-to-b from-indigo-500 to-indigo-700 border-none shadow-2xl shadow-indigo-600/20 transform md:-translate-y-4' 
                : 'bg-white border border-slate-200 shadow-xl'
            }`}
          >
            {pkg.highlight && (
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-slate-900 text-indigo-400 text-xs font-bold uppercase tracking-widest py-2 px-4 rounded-full shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className="mb-8">
              <div className={`mb-6 p-4 rounded-2xl inline-flex ${pkg.highlight ? 'bg-white/10 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                {pkg.icon}
              </div>
              <h3 className={`font-display font-bold text-2xl mb-2 ${pkg.highlight ? 'text-white' : 'text-slate-900'}`}>{pkg.name}</h3>
              <div className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4 ${pkg.highlight ? 'bg-indigo-400/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                Ideal for: {pkg.target}
              </div>
              <p className={`text-sm ${pkg.highlight ? 'text-indigo-100' : 'text-slate-500'}`}>
                {pkg.description}
              </p>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {pkg.features.map((feature, fIndex) => (
                <li key={fIndex} className="flex items-start gap-3">
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${pkg.highlight ? 'text-white' : 'text-indigo-500'}`} />
                  <span className={`text-sm font-medium ${pkg.highlight ? 'text-indigo-50' : 'text-slate-700'}`}>{feature}</span>
                </li>
              ))}
            </ul>

            <Link 
              to="/contact" 
              className={`block w-full py-4 rounded-xl text-center font-bold px-4 transition-all ${
                pkg.highlight 
                  ? 'bg-white text-indigo-700 hover:bg-slate-50' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              Discuss This Tier
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
