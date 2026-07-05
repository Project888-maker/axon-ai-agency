'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Discovery Call',
    desc: 'We map your current workflows and identify every automation opportunity in your business.',
  },
  {
    num: '02',
    title: 'Custom Blueprint',
    desc: 'Our engineers design your bespoke AI system architecture — tailored to your tools, your data, your team.',
  },
  {
    num: '03',
    title: 'Build & Integrate',
    desc: 'We build, test, and connect everything to your existing software stack. Zero disruption to your operations.',
  },
  {
    num: '04',
    title: 'Launch & Scale',
    desc: 'Go live in weeks, not months. We monitor, optimise, and expand your automation as you grow.',
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="work" className="py-28 px-6 bg-axon-navy" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="font-inter text-xs tracking-[0.3em] text-axon-gold uppercase mb-4">How It Works</p>
          <h2 className="font-grotesk font-bold text-axon-parchment" style={{fontSize:'clamp(32px,4vw,52px)'}}>
            From conversation to live system
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-axon-gold/15" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              <div className="w-16 h-16 border border-axon-gold/30 flex items-center justify-center mb-6 relative bg-axon-navy">
                <span className="font-grotesk font-bold text-axon-gold tracking-wider text-sm">{step.num}</span>
              </div>
              <h3 className="font-grotesk font-bold text-axon-parchment text-lg mb-3">{step.title}</h3>
              <p className="font-inter text-sm text-axon-muted leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}