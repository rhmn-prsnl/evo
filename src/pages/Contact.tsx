import { Briefcase, MapPin, Mail, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-12 md:py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold uppercase tracking-wider mb-6">
            <Briefcase className="w-4 h-4" />
            Let's Work Together
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tight">
            Ready to make <span className="text-indigo-600">headlines</span>?
          </h1>
          <p className="text-lg text-slate-600 mb-12 leading-relaxed max-w-lg">
            Fill out the form with your advertising goals and approximate budget. Our media buyers will evaluate the best channels across India and Tamil Nadu for your brand and arrange a strategic consultation.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="text-indigo-600 w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-lg mb-1">Regional Headquarters</div>
                <div className="text-slate-600 leading-relaxed">Anna Salai, Guindy<br/>Chennai, Tamil Nadu 600032<br/>India</div>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="text-indigo-600 w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-lg mb-1">Email Us</div>
                <div className="text-slate-600">hello@evolveenterprises.in</div>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="text-indigo-600 w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-lg mb-1">Call Us</div>
                <div className="text-slate-600">+91 (44) 2234-5678</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-2xl shadow-indigo-900/5">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900">First Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors" placeholder="Karthik" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900">Last Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors" placeholder="Raj" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Company Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors" placeholder="Your Brand Pvt Ltd." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Work Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors" placeholder="karthik@company.in" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Primary Region of Interest</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors bg-white font-sans text-slate-700">
                <option value="">Select a region...</option>
                <option value="tn">Tamil Nadu Only</option>
                <option value="south">South India (TN, KL, KA, AP, TS)</option>
                <option value="national">Pan-India National Campaign</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Services Interested In</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors bg-white font-sans text-slate-700">
                <option value="">Select a service category...</option>
                <option value="print">Print & Newspaper (Daily Thanthi, Hindu etc.)</option>
                <option value="tv">Satellite TV (Sun TV, Vijay TV, etc.)</option>
                <option value="outdoor">Hoardings & Outdoor</option>
                <option value="integrated">Multi-Channel Integrated Campaign</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Message (Optional)</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-colors resize-none" placeholder="Tell us about your campaign goals and estimated budget..."></textarea>
            </div>

            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
