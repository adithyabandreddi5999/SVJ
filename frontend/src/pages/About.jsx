import React from 'react'

export default function About(){
  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 animate-shimmer">
        <span className="inline-flex rounded-full border border-gold/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-[#f7e9bc]">Since 1997</span>
        <h1 className="mt-4 font-elegant text-3xl text-[#f7e9bc] md:text-4xl">About Us</h1>
        <p className="mt-4 max-w-3xl text-white/70">Sri Venkateswara Jewellery Works has been crafting bespoke jewellery since 1997. We specialise in custom designs, bridal sets, and restoration.</p>
      </div>
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="card rounded-3xl p-6">
          <h2 className="text-xl text-[#f7e9bc]">Custom Work Experience</h2>
          <p className="mt-2 text-white/65">Our master artisans work closely with clients to bring visions to life.</p>
        </div>
        <div className="card rounded-3xl p-6">
          <h2 className="text-xl text-[#f7e9bc]">Trust & Craftsmanship</h2>
          <p className="mt-2 text-white/65">A family legacy of quality, transparency, and premium finishing.</p>
        </div>
      </section>
    </div>
  )
}
