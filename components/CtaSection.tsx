'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CtaSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    dur: `${8 + Math.random() * 12}s`,
    del: `${Math.random() * 8}s`,
    drift: `${(Math.random() - 0.5) * 60}px`,
    size: Math.random() > 0.5 ? 2 : 1,
  }))

  return (
    <section id="contact" className="relative py-36 px-6 bg-axon-navy overflow-hidden" ref={ref}>
      {/* Particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute bottom-0 rounded-full bg-axon-gold particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--dur': p.dur,
            '--del': p.del,
            '--drift': p.drift,
          } as React.CSSProperties}
        />
      ))}

      {/* Gold corner accents */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t border-l border-axon-gold/20" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b border-r border-axon-gold/20" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-inter text-xs tracking-[0.3em] text-axon-gold uppercase mb-6">Get Started</p>
          <h2 className="font-grotesk font-bold text-axon-parchment mb-6" style={{fontSize:'clamp(36px,5vw,60px)'}}>
            Ready to automate?
          </h2>
          <p className="font-inter text-axon-muted text-lg mb-10 leading-relaxed">
            Book a free 30-minute audit. We'll show you exactly what we'd automate in your business — no commitment, no fluff.
          </p>
          <a
            href="mailto:contact@axon.ai"
            className="inline-flex items-center gap-3 font-grotesk font-medium text-sm px-10 py-4 bg-axon-gold text-axon-bg hover:bg-axon-gold-hover transition-all duration-300 tracking-wider group mb-8"
          >
            Book Your Free Audit
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="font-inter text-xs text-axon-muted/60 tracking-wider">
            No contracts · Cancel anytime · First automation live in 3 weeks
          </p>
        </motion.div>
      </div>
    </section>
  )
}