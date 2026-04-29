import React from 'react'

export default function Contact(){
  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 animate-shimmer">
        <h1 className="font-elegant text-3xl text-[#f7e9bc] md:text-4xl">Contact</h1>
        <p className="mt-2 text-white/60">Visit the shop, call us, or message on WhatsApp for inquiries and custom orders.</p>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="card rounded-3xl p-6">
          <p className="text-white/70"><strong className="text-[#f7e9bc]">Owner:</strong> Madivada Naga Srinivas</p>
          <p className="mt-3 text-white/70"><strong className="text-[#f7e9bc]">Address:</strong> Sri Venkateswara Jewellery Works, Nagayalanka</p>
          <p className="mt-3 text-white/70"><strong className="text-[#f7e9bc]">Phone:</strong> +91 94915 49998</p>
          <p className="mt-3 text-white/70"><strong className="text-[#f7e9bc]">Hours:</strong> Wednesday to Monday, 10:30 AM - 2:00 PM and 4:00 PM - 8:15 PM</p>
          <p className="mt-2 text-white/60"><strong className="text-[#f7e9bc]">Tuesday:</strong> Holiday</p>
          <a className="mt-5 inline-flex rounded-full px-5 py-3 btn-gold transition-transform duration-300 hover:scale-[1.03]" href="https://wa.me/919491549998">WhatsApp Us</a>
        </div>
        <div className="card rounded-3xl p-6">
          <h3 className="mb-3 text-lg font-semibold text-[#f7e9bc]">Location</h3>
          <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4415.677334924554!2d80.91272717571219!3d15.948599884713506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a498cb955e841bf%3A0xbe2eba70c61fd0cb!2sSri%20Venkateswara%20Jewellery%20Works!5e1!3m2!1sen!2sin!4v1777456011355!5m2!1sen!2sin" width="100%" height="450" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="rounded-2xl border border-white/10"></iframe>
          <div className="mt-3 text-sm text-white/55">Map link: <a className="text-[#f7e9bc] underline decoration-gold/50 underline-offset-4" href="https://maps.app.goo.gl/3sVb5fhwWrmFoUKs8" target="_blank" rel="noreferrer">Open in Google Maps</a></div>
        </div>
      </div>
    </div>
  )
}
