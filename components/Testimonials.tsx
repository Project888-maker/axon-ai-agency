'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'AXON automated our entire lead follow-up. We went from 2 hours of manual emails daily to zero. Revenue up 34% in 90 days.',
    name: 'James Whitfield',
    role: 'Director, Whitfield Estate Agents',
    location: 'London',
    initials: 'JW',
  },
  {
    quote: 'Our chatbot handles 80% of patient enquiries now. The team focuses on actual dentistry. Best investment we made this year.',
    name: 'Dr. Sarah Chen',
    role: 'Principal Dentist',
    location: 'Kensington Dental',
    initials: 'SC',
  },
  {
    quote: 'Three weeks from first call to live system. AXON delivered exactly what they promised — on time, on budget, no drama.',
    name: 'Marcus Reid',
    role: 'CEO, Reid Recruitment Group',
    location: 'Manchester',
    initials: 'MR',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 px-6 bg-axon-bg" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-inter text-xs tracking-[0.3em] text-axon-gold uppercase mb-4">Client Results</p>
          <h2 className="font-grotesk font-bold text-axon-parchment" style={{fontSize:'clamp(32px,4vw,52px)'}}>
            What clients say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-axon-gold/15 bg-axon-surface p-8 flex flex-col gap-6 hover:border-axon-gold/30 transition-colors duration-300"
            >
              <div className="w-8 h-8 border-t-2 border-l-2 border-axon-gold flex items-center justify-center">
                <Quote size={14} className="text-axon-gold" />
              </div>
              <p className="font-inter text-axon-parchment/80 leading-relaxed text-sm flex-1">{t.quote}</p>
              <div className="flex items-center gap-4 pt-4 border-t border-axon-gold/10">
                <div className="w-10 h-10 bg-axon-gold/15 border border-axon-gold/30 flex items-center justify-center">
                  <span className="font-grotesk font-bold text-xs text-axon-gold">{t.initials}</span>
                </div>
                <div>
                  <p className="font-grotesk font-medium text-sm text-axon-parchment">{t.name}</p>
                  <p className="font-inter text-xs text-axon-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}