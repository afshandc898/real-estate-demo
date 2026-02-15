import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code, Globe, Home, Phone, Search, Key, TrendingUp, CheckCircle } from 'lucide-react'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => { window.addEventListener('scroll', () => setIsScrolled(window.scrollY > 50), { passive: true }) }, [])
  return (
    <>
      <div className="demo-banner">✨ Demo by CrateWeb — Get Your Website <a href="https://crateweb.com.au">→</a></div>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-[40px] left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2"><Code className="w-8 h-8 text-[#059669]" /><span className="font-bold text-xl text-[#1F2937]">CrateWeb</span></a>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Pricing', 'Contact'].map((item) => (<button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })} className="text-[#1F2937] hover:text-[#059669] font-medium">{item}</button>))}
            <a href="tel:1800123456" className="bg-[#059669] text-white px-6 py-2.5 rounded-full font-semibold">Free Quote</a>
          </div>
        </div>
      </motion.nav>
    </>
  )
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 pb-20 bg-gradient-to-br from-[#FDFCF8] to-[#D1FAE5]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#059669]/20 text-[#059669] px-4 py-2 rounded-full text-sm font-semibold mb-6"><Home className="w-4 h-4" /> Websites for Agents</div>
          <h1 className="text-5xl md:text-6xl font-bold text-[#1F2937] leading-tight mb-6">Stunning Websites for <span className="text-[#059669]">Real Estate</span></h1>
          <p className="text-lg text-[#4B5563] mb-8">Showcase listings, capture leads, and build your brand with a professional real estate website. IDX-ready, mobile-optimized, and built to sell.</p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:1800123456" className="bg-[#059669] text-white px-8 py-4 rounded-full font-semibold text-lg">Get Free Quote</a>
            <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 border-2 border-[#059669] text-[#059669] rounded-full font-semibold">View Pricing</button>
          </div>
          <div className="flex gap-8 mt-8 text-[#4B5563] text-sm">
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#059669]" /> Property Listings</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#059669]" /> Lead Capture</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#059669]" /> Map Integration</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: Home, title: 'Listing Showcase', desc: 'Beautiful property displays with photos and details' },
    { icon: Search, title: 'Property Search', desc: 'Advanced filters for buyers to find their home' },
    { icon: Key, title: 'Lead Capture', desc: 'Forms to capture buyer and seller inquiries' },
    { icon: TrendingUp, title: 'SEO Optimized', desc: 'Rank higher for local real estate searches' },
  ]
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#059669] font-semibold">WEBSITES FOR REAL ESTATE</span><h2 className="text-4xl font-bold text-[#1F2937] mt-4">Built to Sell Properties</h2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-[#FDFCF8] rounded-2xl p-6 shadow-lg" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#059669]/10 rounded-xl flex items-center justify-center mb-4"><service.icon className="w-7 h-7 text-[#059669]" /></div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-2">{service.title}</h3>
              <p className="text-[#6B7280]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    { name: 'Agent', price: '$700', features: ['5-page site', 'Property listings', 'Contact forms', 'Agent profile', 'Mobile responsive'] },
    { name: 'Agency', price: '$1,800', popular: true, features: ['Up to 10 pages', 'Team profiles', 'Advanced search', 'Lead management', 'SEO optimization', '6 months support'] },
    { name: 'Enterprise', price: '$3,500', features: ['Unlimited pages', 'IDX integration', 'CRM connection', 'Custom features', 'Speed optimization', '12 months support'] },
  ]
  return (
    <section id="pricing" className="py-24 bg-[#FDFCF8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#059669] font-semibold">REAL ESTATE WEBSITES</span><h2 className="text-4xl font-bold text-[#1F2937] mt-4">Pricing Packages</h2></div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-[#059669] text-white' : 'bg-white border border-emerald-200'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-white text-[#059669] text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>}
              <h3 className={`text-xl font-bold mt-4 ${plan.popular ? '' : 'text-[#1F2937]'}`}>{plan.name}</h3>
              <p className={`text-4xl font-bold mt-2 ${plan.popular ? '' : 'text-[#1F2937]'}`}>{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><CheckCircle className={`w-5 h-5 ${plan.popular ? 'text-white' : 'text-[#059669]'}`} /> <span className={plan.popular ? '' : 'text-[#6B7280]'}>{f}</span></li>))}
              </ul>
              <button className={`w-full mt-8 py-3 rounded-full font-semibold ${plan.popular ? 'bg-white text-[#059669]' : 'bg-[#059669] text-white'}`}>Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <section id="contact" className="py-24 bg-[#1F2937]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">Sell More Properties</h2>
            <p className="text-gray-400 mb-8">A professional website that attracts buyers and sellers.</p>
            <div className="flex items-center gap-4"><Phone className="w-6 h-6 text-[#D4AF37]" /><div><p className="text-gray-400 text-sm">Call us</p><p className="text-xl font-bold">1800 123 456</p></div></div>
          </div>
          <div className="bg-white rounded-2xl p-8">
            {submitted ? <div className="text-center py-12"><CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" /><h3 className="text-2xl font-bold text-[#1F2937]">Request Sent!</h3></div> : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
                <input type="text" placeholder="Agency/Agent Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border rounded-xl" required />
                <button type="submit" className="w-full py-4 bg-[#059669] text-white rounded-xl font-semibold">Get Free Quote</button>
                <p className="text-xs text-center text-gray-400">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main><Hero /><Services /><Pricing /><Contact /></main>
      <footer className="bg-[#111827] text-white py-8 text-center">
        <p>© 2024 CrateWeb — Websites for Real Estate</p>
      </footer>
    </div>
  )
}

export default App