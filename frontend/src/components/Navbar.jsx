import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070a]/85 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to='/' className="flex items-center gap-3 group">
          <img src="/logo.jpg" alt="Sri Venkateswara Jewellery Works logo" className="h-12 w-12 rounded-2xl ring-1 ring-gold/30 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3 animate-float object-cover" />
          <div className="leading-tight">
            <div className="font-elegant text-lg md:text-xl tracking-wide text-[#f7e9bc]">
              Sri Venkateswara Jewellery Works
            </div>
            <div className="text-[11px] uppercase tracking-[0.34em] text-white/45">Since 1997 • Nagayalanka</div>
          </div>
        </Link>
        <nav className="hidden md:flex gap-7 items-center text-sm text-white/80">
          <Link className="nav-link" to='/'>Home</Link>
          <Link className="nav-link" to='/gallery'>Gallery</Link>
          <Link className="nav-link" to='/about'>About</Link>
          <Link className="nav-link" to='/contact'>Contact</Link>
          <Link to='/admin' className="rounded-full border border-gold/40 bg-white/5 px-4 py-2 text-[#f7e9bc] transition-all duration-300 hover:bg-gold hover:text-black hover:shadow-[0_0_24px_rgba(197,157,95,0.35)]">
            Admin
          </Link>
        </nav>
        <div className="md:hidden text-white/80">
          <Link to='/gallery' className="rounded-full border border-white/15 px-3 py-2 text-sm">Menu</Link>
        </div>
      </div>
    </header>
  )
}
