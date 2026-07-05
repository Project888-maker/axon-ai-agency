'use client'
import { useEffect, useRef, useState } from 'react'

function Counter({ target, prefix = '', suffix = '', decimals = 0 }: {
  target: number, prefix?: string, suffix?: string, decimals?: number
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 2000
        const steps = 60
        const increment = target / steps
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            setCount(target)
            clearInterval(timer)
          } else {
            setCount(parseFloat(current.toFixed(decimals)))
          }
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, decimals])

  return (
    <div ref={ref} className="font-grotesk font-bold text-axon-gold" style={{fontSize:'clamp(40px,5vw,64px)'}}>
      {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}{suffix}
    </div>
  )
}

export default function Stats() {
  const stats = [
    { prefix: '£', value: 2.4, suffix: 'M+', decimals: 1, label: 'Revenue generated for clients' },
    { prefix: '', value: 47, suffix: '', decimals: 0, label: 'Businesses automated' },
    { prefix: '', value: 94, suffix: '%', decimals: 0, label: 'Average time saved on manual tasks' },
    { prefix: '', value: 3, suffix: ' wks', decimals: 0, label: 'Average time to first automation live' },
  ]

  return (
    <section className="bg-axon-navy py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className={`text-center md:text-left ${
            i < stats.length - 1 ? 'md:border-r md:border-axon-gold/15 md:pr-8' : ''
          }`}>
            <Counter target={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
            <p className="font-inter text-sm text-axon-muted mt-2 leading-relaxed">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}