import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-axon-bg border-t border-axon-gold/10 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="font-grotesk font-bold text-2xl tracking-[0.25em] text-axon-gold mb-4">AXON</div>
            <p className="font-inter text-sm text-axon-muted leading-relaxed max-w-xs">
              AI Automation for UK Businesses. We build the systems that let you scale without hiring.
            </p>
          </div>
          <div>
            <p className="font-grotesk font-medium text-xs tracking-[0.2em] text-axon-gold uppercase mb-5">Services</p>
            <ul className="space-y-3">
              {['AI Lead Generation', 'Workflow Automation', 'AI Chatbots', 'CRM Integration', 'Custom AI Systems'].map(s => (
                <li key={s}><a href="#services" className="font-inter text-sm text-axon-muted hover:text-axon-gold transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-grotesk font-medium text-xs tracking-[0.2em] text-axon-gold uppercase mb-5">Company</p>
            <ul className="space-y-3 mb-8">
              {['About', 'Work', 'Contact'].map(s => (
                <li key={s}><a href={`#${s.toLowerCase()}`} className="font-inter text-sm text-axon-muted hover:text-axon-gold transition-colors">{s}</a></li>
              ))}
            </ul>
            <a href="mailto:contact@axon.ai"
              className="inline-flex items-center gap-2 font-grotesk text-xs tracking-wider text-axon-gold border border-axon-gold/30 px-4 py-2.5 hover:bg-axon-gold hover:text-axon-bg transition-all duration-300">
              Book a Call <ArrowRight size={12} />
            </a>
          </div>
        </div>
        <div className="border-t border-axon-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-inter text-xs text-axon-muted/60">© 2025 AXON AI Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="font-inter text-xs text-axon-muted/60 hover:text-axon-gold transition-colors">Privacy Policy</a>
            <a href="#" className="font-inter text-xs text-axon-muted/60 hover:text-axon-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}