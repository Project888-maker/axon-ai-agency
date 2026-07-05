'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'

export default function Hero() {
  const [audioPlaying, setAudioPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const toggleAudio = () => {
    if (!audioRef.current) return
    if (audioPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setAudioPlaying(!audioPlaying)
  }

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background video */}
      <video
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-35"
        src="https://v3b.fal.media/files/b/0aa11518/1GksT__GG7v_yTBj0Lvul_video.mp4"
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-axon-bg via-axon-bg/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-axon-bg/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
        <div className="max-w-3xl">
          <p className="font-inter text-xs font-medium tracking-[0.35em] text-axon-gold uppercase mb-6 animate-fade-in-up" style={{animationDelay:'0.2s', opacity:0, animationFillMode:'forwards'}}>
            AI Automation Agency
          </p>
          <h1 className="font-grotesk font-bold leading-[1.02] text-axon-parchment mb-2 animate-fade-in-up"
            style={{fontSize:'clamp(42px,6vw,80px)', animationDelay:'0.4s', opacity:0, animationFillMode:'forwards'}}>
            We automate the work.
          </h1>
          <h1 className="font-grotesk font-bold leading-[1.02] text-axon-parchment mb-4 animate-fade-in-up"
            style={{fontSize:'clamp(42px,6vw,80px)', animationDelay:'0.55s', opacity:0, animationFillMode:'forwards'}}>
            You own the results.
          </h1>

          {/* Signature gold line SVG */}
          <svg width="420" height="8" viewBox="0 0 420 8" className="mb-8 block" style={{maxWidth:'100%'}}>
            <path d="M0 4 Q105 1 210 4 Q315 7 420 4" stroke="#C9A84C" strokeWidth="2" fill="none"
              strokeDasharray="600" className="animate-draw" />
          </svg>

          <p className="font-inter text-lg text-axon-muted max-w-[520px] leading-relaxed mb-10 animate-fade-in-up"
            style={{animationDelay:'0.8s', opacity:0, animationFillMode:'forwards'}}>
            AXON builds bespoke AI systems for UK businesses — from lead automation to full workflow transformation. We handle the complexity. You take the credit.
          </p>

          <div className="flex flex-wrap gap-4 items-center animate-fade-in-up"
            style={{animationDelay:'1s', opacity:0, animationFillMode:'forwards'}}>
            <a href="#contact"
              className="flex items-center gap-2 font-grotesk font-medium text-sm px-7 py-3.5 bg-axon-gold text-axon-bg hover:bg-axon-gold-hover transition-all duration-300 tracking-wider group">
              Book a Free Audit
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services"
              className="font-grotesk font-medium text-sm px-7 py-3.5 border border-axon-parchment/20 text-axon-parchment/70 hover:border-axon-gold/50 hover:text-axon-gold transition-all duration-300 tracking-wider">
              See Our Work
            </a>
          </div>
        </div>
      </div>

      {/* Voiceover player */}
      <div className="absolute bottom-8 right-8 z-20">
        <button onClick={toggleAudio}
          className="flex items-center gap-3 px-4 py-2.5 border border-axon-gold/30 bg-axon-bg/80 backdrop-blur-sm hover:border-axon-gold/60 transition-all duration-300 group">
          <div className={`w-6 h-6 rounded-full border border-axon-gold flex items-center justify-center ${
            audioPlaying ? 'bg-axon-gold' : ''
          }`}>
            <Play size={10} className={audioPlaying ? 'text-axon-bg' : 'text-axon-gold'} fill={audioPlaying ? '#0A0A0F' : 'none'} />
          </div>
          <span className="font-grotesk text-xs tracking-[0.2em] text-axon-gold">AXON</span>
          <div className="flex gap-0.5 items-center h-4">
            {[1,2,3,4,5].map(i => (
              <div key={i} className={`w-0.5 bg-axon-gold/60 rounded-full transition-all ${
                audioPlaying ? 'animate-pulse' : ''
              }`} style={{height: audioPlaying ? `${8 + Math.sin(i) * 6}px` : '4px'}} />
            ))}
          </div>
        </button>
        <audio ref={audioRef} src="https://v3b.fal.media/files/b/0aa1152c/Dv-KE1IflYN605NZvp6-i_axon-ai-agency-1783288759.mp3" />
      </div>
    </section>
  )
}