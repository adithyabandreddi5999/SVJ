import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({p}){
  return (
    <div className="card group overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(197,157,95,0.14)]">
      <Link to={`/product/${p.id}`}>
        <div className="relative overflow-hidden">
          <img src={p.image_url || '/logo.jpg'} alt={p.name} className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70" />
        </div>
      </Link>
      <div className="p-4">
        <div className="font-semibold text-[#f7e9bc] transition-colors duration-300 group-hover:text-white">{p.name}</div>
        <div className="mt-1 text-sm text-white/60">{p.weight} • {p.category}</div>
      </div>
    </div>
  )
}
