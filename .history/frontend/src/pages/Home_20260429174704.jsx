import React, {useEffect, useMemo, useState} from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const [featured, setFeatured] = useState([])
  const [slides, setSlides] = useState([])
  const [activeSlide, setActiveSlide] = useState(0)
  const [deliveredCount, setDeliveredCount] = useState(0)

  useEffect(()=>{
    axios.get('/jewellery/?per_page=8').then(r=>setFeatured(Array.isArray(r.data?.items) ? r.data.items : [])).catch(()=>{})
    axios.get('/slides/').then(r=>setSlides(Array.isArray(r.data) ? r.data : [])).catch(()=>{})
  },[])

  useEffect(()=>{
    const target = 5000
    const duration = 1800
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      setDeliveredCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [])

  useEffect(()=>{
    if (!slides.length) return
    const timer = setInterval(()=> setActiveSlide((prev) => (prev + 1) % slides.length), 4500)
    return () => clearInterval(timer)
  }, [slides.length])

  const currentSlide = useMemo(() => (Array.isArray(slides) ? slides[activeSlide] || null : null), [slides, activeSlide])

  return (
    <div className="container mx-auto p-6 md:p-8">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-10 hero-glow animate-shimmer">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#f7e9bc]/10 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-gold/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-[#f7e9bc]">Luxury Jewellery Since 1997 • Nagayalanka</span>
            <h1 className="mt-5 max-w-xl font-elegant text-4xl leading-tight text-[#f7e9bc] md:text-6xl">
              Sri Venkateswara Jewellery Works
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/70 md:text-lg">
              Premium handcrafted jewellery with timeless designs, custom works, gold and silver collections, and elegant delivery-ready showcases.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a className="rounded-full px-6 py-3 btn-gold transition-transform duration-300 hover:scale-[1.03]" href="/gallery">Shop The Collection</a>
              <a className="rounded-full border border-white/12 bg-white/5 px-6 py-3 text-white/85 transition-all duration-300 hover:border-gold/40 hover:text-[#f7e9bc]" href="/contact">Contact Us</a>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="card rounded-3xl p-4 text-center">
                <div className="text-3xl font-semibold text-[#f7e9bc]">{deliveredCount.toLocaleString()}+</div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-white/45">Items Delivered</div>
              </div>
              <div className="card rounded-3xl p-4 text-center">
                <div className="text-xl font-semibold text-[#f7e9bc]">Gold</div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-white/45">Signature Range</div>
              </div>
              <div className="card rounded-3xl p-4 text-center">
                <div className="text-xl font-semibold text-[#f7e9bc]">Silver</div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-white/45">Also Delivered</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-gold/20 via-transparent to-transparent blur-2xl" />
          <div className="glass-panel overflow-hidden rounded-[2rem] border border-white/10 p-4 hero-glow animate-float">
            {currentSlide ? (
              <img src={currentSlide.image_url} alt={currentSlide.title} className="h-[360px] w-full rounded-[1.5rem] object-cover" />
            ) : (
              <img src="/logo.jpg" alt="Sri Venkateswara Jewellery Works logo" className="h-[360px] w-full rounded-[1.5rem] object-cover" />
            )}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.25em] text-white/55 md:text-sm">
            <div className="rounded-2xl border border-white/8 bg-white/5 p-3">Gold</div>
            <div className="rounded-2xl border border-white/8 bg-white/5 p-3">Silver</div>
            <div className="rounded-2xl border border-white/8 bg-white/5 p-3">Custom</div>
          </div>
          {slides.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {Array.isArray(slides) && slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={()=>setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${idx===activeSlide ? 'w-8 bg-[#f7e9bc]' : 'w-2.5 bg-white/30'}`}
                  aria-label={`Show slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-elegant text-2xl text-[#f7e9bc] md:text-3xl">Featured Collections</h2>
            <p className="mt-1 text-sm text-white/55">Selected pieces curated for the latest showcase</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {featured.map(p=> <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  )
}
