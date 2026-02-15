import { Building2, Mail, MapPin, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-emerald-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-10 h-10 text-emerald-400" />
              <span className="text-2xl font-bold font-['Space_Grotesk']">Premier Property</span>
            </div>
            <p className="text-emerald-200 mb-6 max-w-sm">Your trusted real estate partner in Melbourne. Buying, selling, leasing, and property management.</p>
            <div className="space-y-3">
              <a href="mailto:info@premierproperty.com.au" className="flex items-center gap-3 text-emerald-200 hover:text-white transition-colors"><Mail className="w-5 h-5 text-emerald-400" />info@premierproperty.com.au</a>
              <div className="flex items-center gap-3 text-emerald-200"><MapPin className="w-5 h-5 text-emerald-400" />789 High Street, Armadale</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-emerald-200 hover:text-white transition-colors">Property Sales</a></li>
              <li><a href="#services" className="text-emerald-200 hover:text-white transition-colors">Property Management</a></li>
              <li><a href="#services" className="text-emerald-200 hover:text-white transition-colors">Appraisals</a></li>
              <li><a href="#pricing" className="text-emerald-200 hover:text-white transition-colors">Web Development</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <div className="text-emerald-200 space-y-2">
              <p>(03) 9000 0004</p>
              <p>Free Appraisals</p>
            </div>
          </div>
        </div>
        <div className="py-6 border-t border-emerald-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-emerald-300 text-sm">© {currentYear} Premier Property Group. All rights reserved.</p>
          <p className="text-emerald-300 text-sm">Licensed Estate Agent | Demo by <a href="mailto:hello@crateweb.com.au" className="underline">CrateWeb</a></p>
        </div>
      </div>
      <button onClick={scrollToTop} className="fixed bottom-8 right-8 w-12 h-12 bg-emerald-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-700 transition-colors duration-300 z-50"><ArrowUp className="w-5 h-5" /></button>
    </footer>
  )
}
export default Footer