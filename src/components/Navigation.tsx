import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Building2 } from 'lucide-react'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  useEffect(() => { const handleScroll = () => setIsScrolled(window.scrollY > 50); window.addEventListener('scroll', handleScroll, { passive: true }); return () => window.removeEventListener('scroll', handleScroll) }, [])
  const navLinks = [{ name: 'Services', href: '#services' }, { name: 'Web', href: '#pricing' }, { name: 'Contact', href: '#contact' }]
  const scrollToSection = (href: string) => { document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); setIsMobileMenuOpen(false) }
  return (
    <>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }} className={`fixed top-8 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="flex items-center gap-3 group">
              <Building2 className="w-8 h-8 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xl font-bold font-['Space_Grotesk'] tracking-tight text-emerald-900">Premier Property</span>
            </a>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (<button key={link.name} onClick={() => scrollToSection(link.href)} className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors duration-200">{link.name}</button>))}
              <button onClick={() => scrollToSection('#contact')} className="px-6 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:bg-emerald-700 transition-all duration-300">Get Appraisal</button>
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-slate-700 hover:text-emerald-600 transition-colors">{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
      </motion.nav>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-30 bg-white pt-32 px-6 md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link, index) => (<motion.button key={link.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} onClick={() => scrollToSection(link.href)} className="text-left text-2xl font-bold text-slate-800 py-3 border-b border-slate-100 hover:text-emerald-600 transition-colors">{link.name}</motion.button>))}
              <button onClick={() => scrollToSection('#contact')} className="mt-4 px-6 py-4 bg-emerald-600 text-white text-lg font-semibold rounded-full">Get Appraisal</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
export default Navigation