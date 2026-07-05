'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Zap, Bot, GitBranch, Database, FileText, Cpu } from 'lucide-react'

const services = [
  {
    title: 'AI Lead Generation',
    desc: 'Automated prospecting, qualification, and follow-up sequences that run 24/7. Your pipeline never sleeps.',
    icon: Zap,
    large: true,
    video: 'https://v3b.fal.media/files/b/0aa1152b/1ur4lgiUWcdJg5feYwxgK_video.mp4',
  },
  {
    title: 'Workflow Automation',
    desc: 'End-to-end business process automation. Eliminate repetitive tasks across your entire operation.',
    icon: GitBranch,
    large: false,
    video: null,
  },
  {
    title: 'AI Chatbots',
    desc: '24/7 customer service and sales bots trained on your business — handle enquiries while you sleep.',
    icon: Bot,
    large: false,
    video: null,
  },
  {
    title: 'CRM Integration',
    desc: 'Connect your CRM to every tool in your stack. Data flows automatically, nothing falls through.',
    icon: Database,
    large: false,
    video: null,
  },
  {
    title: 'Content Automation',
    desc: 'AI-generated, brand-aligned content at scale — social, email, SEO, and beyond.',
    icon: FileText,
    large: false,
    video: null,
  },
  {
    title: 'Custom AI Systems',
    desc: 'Bespoke AI models trained on your data, your processes, your business logic. Built from scratch.',
    icon: Cpu,
    large: true,
    video: 'https://v3b.fal.media/files/b/0aa11519/L1lxb5C7ZEzQ29La_YPPb_video.mp4',
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="py-28 px-6 bg-axon-bg" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-16"
        >
          <p className="font-inter text-xs tracking-[0.3em] text-axon-gold uppercase mb-4">What We Build</p>
          <h2 className="font-grotesk font-bold text-axon-parchment" style={{fontSize:'clamp(32px,4vw,52px)'}}>
            Automation that actually works
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className={`relative group overflow-hidden border border-axon-gold/10 hover:border-axon-gold/40 transition-all duration-500 ${
                  s.large ? 'md:col-span-2' : ''
                } bg-axon-surface`}
                style={{minHeight: s.large ? '280px' : '220px'}}
              >
                {s.video && (
                  <video autoPlay muted loop playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                    src={s.video}
                  />
                )}
                <div className="relative z-10 p-8 flex flex-col h-full justify-between">
                  <div>
                    <Icon size={28} className="text-axon-gold mb-5" strokeWidth={1.5} />
                    <h3 className="font-grotesk font-bold text-xl text-axon-parchment mb-3">{s.title}</h3>
                    <p className="font-inter text-sm text-axon-muted leading-relaxed">{s.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-axon-gold text-xs font-grotesk font-medium tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn more <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}