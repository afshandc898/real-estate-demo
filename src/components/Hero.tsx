import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Building2, Phone, TrendingUp, Award } from 'lucide-react'

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50/30 to-white pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div animate={{ x: [0, 100, 0], y: [0, -50, 0] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-20 -left-20 w-[600px] h-[600px] bg-gradient-to-br from-emerald-400/20 to-green-300/20 rounded-full blur-3xl" />
        <motion.div animate={{ x: [0, -80, 0], y: [0, 80, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -bottom-40 -right-20 w-[500px] h-[500px] bg-gradient-to-br from-green-400/20 to-emerald-300/20 rounded-full blur-3xl" />
      </div>
      <motion.div style={{ y, opacity }} className="container mx-auto px-6 lg:px-8 relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/50 backdrop-blur-sm rounded-full border border-emerald-200 mb-8"><Award className="w-4 h-4 text-emerald-600" /><span className="text-sm font-medium text-emerald-800">Melbourne's Trusted Agents</span></motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              <span className="text-emerald-900">Your Property</span><br /><span className="text-gradient">Journey</span><br /><span className="text-emerald-900">Starts Here</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg md:text-xl text-slate-600 mb-4 max-w-xl mx-auto lg:mx-0">Buying, selling, or leasing? Our experienced team delivers results. Professional websites and digital marketing for property professionals.</motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <div className="flex items-center gap-2 text-sm text-slate-600"><Phone className="w-4 h-4 text-emerald-600" /><span>Free Appraisals</span></div>
              <div className="flex items-center gap-2 text-sm text-slate-600"><TrendingUp className="w-4 h-4 text-emerald-600" /><span>Market Leaders</span></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button onClick={scrollToContact} className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">Get Free Appraisal<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></button>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-green-500 rounded-3xl flex items-center justify-center shadow-2xl"><Building2 className="w-40 h-40 text-white" /></div>
              <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg"><span className="text-xl font-bold text-white">#1</span></motion.div>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-20 pt-12 border-t border-emerald-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{ value: '500+', label: 'Properties Sold' }, { value: '$2B+', label: 'Sales Volume' }, { value: '98%', label: 'Client Satisfaction' }, { value: '15+', label: 'Years Experience' }].map((stat, index) => (<div key={index} className="text-center"><div className="text-3xl md:text-4xl font-bold text-emerald-800 mb-1">{stat.value}</div><div className="text-sm text-slate-500">{stat.label}</div></div>))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
export default Hero