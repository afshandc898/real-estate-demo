import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Star, ArrowRight, HelpCircle } from 'lucide-react'

const webPackages = [
  { name: 'Starter', price: '$500', description: 'Perfect for individual agents', features: ['Up to 3 pages', 'Agent profile', 'Contact form', 'Basic SEO', '1 week delivery'], popular: false, cta: 'Get Started' },
  { name: 'Professional', price: '$1,000', description: 'For growing agencies', features: ['Up to 5 pages', 'Property listings', 'Lead capture', 'Testimonials', 'Google Analytics', '2 weeks delivery'], popular: true, cta: 'Most Popular' },
  { name: 'Premium', price: '$1,500', description: 'Full-featured agency site', features: ['Up to 8 pages', 'Advanced listings', 'Team profiles', 'Blog', 'IDX integration', '3 weeks delivery'], popular: false, cta: 'Go Premium' },
]

const faqItems = [
  { question: 'Can you integrate property listings?', answer: 'Yes, our Premium package includes property listing functionality and can integrate with IDX for automatic listing updates.' },
  { question: 'Do you work with individual agents?', answer: 'Absolutely! We have packages suitable for individual agents all the way up to large agencies.' },
  { question: 'What about ongoing support?', answer: 'We offer monthly maintenance packages starting at $49/month for hosting, updates, and content changes.' },
]

const Pricing = () => {
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-50/50 to-transparent" />
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 text-sm font-semibold rounded-full mb-4">Web Development</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-emerald-900 mb-6">Real Estate <span className="text-gradient">Websites</span></motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-lg text-slate-600">Professional websites designed specifically for property professionals.</motion.p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {webPackages.map((pkg, index) => (
            <motion.div key={pkg.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className={`relative rounded-3xl p-8 transition-all duration-500 ${pkg.popular ? 'bg-gradient-to-br from-emerald-600 to-green-600 text-white shadow-2xl shadow-emerald-500/30 scale-105 z-10' : 'bg-white border-2 border-slate-100 shadow-xl shadow-slate-200/50 hover:border-emerald-200'}`}>
              {pkg.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-400 to-amber-500 text-white text-sm font-bold rounded-full flex items-center gap-1"><Star className="w-4 h-4 fill-current" />Most Popular</div>}
              <h3 className={`text-xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-emerald-900'}`}>{pkg.name}</h3>
              <p className={`text-sm mb-6 ${pkg.popular ? 'text-emerald-100' : 'text-slate-500'}`}>{pkg.description}</p>
              <div className="mb-8"><span className={`text-5xl font-bold ${pkg.popular ? 'text-white' : 'text-emerald-900'}`}>{pkg.price}</span><span className={`text-sm ${pkg.popular ? 'text-emerald-100' : 'text-slate-400'}`}> one-time</span></div>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, i) => (<li key={i} className="flex items-start gap-3"><div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${pkg.popular ? 'bg-white/20' : 'bg-emerald-100'}`}><Check className={`w-3 h-3 ${pkg.popular ? 'text-white' : 'text-emerald-600'}`} /></div><span className={`text-sm ${pkg.popular ? 'text-emerald-50' : 'text-slate-600'}`}>{feature}</span></li>))}
              </ul>
              <button onClick={scrollToContact} className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${pkg.popular ? 'bg-white text-emerald-600 hover:bg-emerald-50' : 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white hover:shadow-lg'}`}>{pkg.cta}<ArrowRight className="w-5 h-5" /></button>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8"><h3 className="text-2xl font-bold text-emerald-900">Frequently Asked Questions</h3></div>
          <div className="space-y-4">{faqItems.map((item, index) => (<div key={index} className="bg-emerald-50 rounded-xl p-5 border border-emerald-100"><h4 className="font-semibold text-emerald-900 mb-2">{item.question}</h4><p className="text-sm text-slate-600">{item.answer}</p></div>))}</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 rounded-full text-sm text-slate-600"><HelpCircle className="w-4 h-4" /><span>Questions? </span><button onClick={scrollToContact} className="font-semibold text-emerald-600 hover:underline">Contact us</button></div>
        </motion.div>
      </div>
    </section>
  )
}
export default Pricing