import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, CheckCircle, Clock, Building2 } from 'lucide-react'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: '', message: '' })
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true) }

  if (submitted) {
    return (
      <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-green-50 border-2 border-green-200 rounded-3xl p-12 text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-8 h-8 text-white" /></div>
              <h3 className="text-2xl font-bold text-green-800 mb-2">Request Received!</h3>
              <p className="text-green-600">We will contact you within 24 hours.</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-emerald-50 to-white" /></div>
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 text-sm font-semibold rounded-full mb-4">Contact Us</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-emerald-900 mb-6">Get Your Free <span className="text-gradient">Appraisal</span></motion.h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0"><Phone className="w-5 h-5 text-emerald-600" /></div>
                <div><div className="font-semibold text-emerald-900">Phone</div><a href="tel:0390000004" className="text-slate-600 hover:text-emerald-600">(03) 9000 0004</a></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0"><Mail className="w-5 h-5 text-emerald-600" /></div>
                <div><div className="font-semibold text-emerald-900">Email</div><a href="mailto:info@premierproperty.com.au" className="text-slate-600 hover:text-emerald-600">info@premierproperty.com.au</a></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0"><MapPin className="w-5 h-5 text-emerald-600" /></div>
                <div><div className="font-semibold text-emerald-900">Office</div><p className="text-slate-600">789 High Street<br />Armadale VIC 3143</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0"><Clock className="w-5 h-5 text-emerald-600" /></div>
                <div><div className="font-semibold text-emerald-900">Hours</div><p className="text-slate-600">Mon-Fri: 9am-6pm<br />Sat: 10am-4pm</p></div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div><label className="block text-sm font-semibold text-emerald-900 mb-2">Name *</label><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all" placeholder="John Smith" /></div>
                <div><label className="block text-sm font-semibold text-emerald-900 mb-2">Phone *</label><input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all" placeholder="04XX XXX XXX" /></div>
              </div>
              <div className="mb-6"><label className="block text-sm font-semibold text-emerald-900 mb-2">Email</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all" placeholder="john@email.com" /></div>
              <div className="mb-6"><label className="block text-sm font-semibold text-emerald-900 mb-2">I am interested in...</label><select value={formData.interest} onChange={(e) => setFormData({...formData, interest: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"><option value="">Select...</option><option value="selling">Selling my property</option><option value="buying">Buying a property</option><option value="renting">Property management</option><option value="appraisal">Free appraisal</option><option value="website">Website design</option></select></div>
              <div className="mb-6"><label className="block text-sm font-semibold text-emerald-900 mb-2">Message</label><textarea rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all resize-none" placeholder="Tell us about your property or requirements..." /></div>
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300">Request Appraisal</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
export default Contact