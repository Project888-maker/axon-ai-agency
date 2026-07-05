export default function MarqueeStrip() {
  const items = [
    'Estate Agents', 'Dental Clinics', 'Law Firms', 'Restaurants',
    'E-commerce Brands', 'Recruitment Agencies', 'Accountancy Firms', 'Property Developers',
    'Financial Advisers', 'Healthcare Providers'
  ]

  return (
    <div className="relative overflow-hidden border-y border-axon-gold/15 bg-axon-gold/5 py-4">
      <div className="flex animate-marquee-inner whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 font-grotesk font-medium text-sm tracking-wider text-axon-gold">
            {item}
            <span className="text-axon-gold/40 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}