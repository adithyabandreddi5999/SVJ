import React, {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import axios from 'axios'

export default function Product(){
  const {id} = useParams()
  const [p,setP]=useState(null)
  useEffect(()=>{ axios.get(`/jewellery/${id}`).then(r=>setP(r.data)).catch(()=>{}) },[id])

  if(!p) return <div className="p-6">Loading...</div>

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="glass-panel overflow-hidden rounded-[2rem] p-4 hero-glow animate-float">
          <img src={p.image_url || '/logo.svg'} alt={p.name} className="w-full rounded-[1.5rem] object-cover" />
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8">
          <span className="inline-flex rounded-full border border-gold/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-[#f7e9bc]">Product Details</span>
          <h1 className="mt-4 font-elegant text-3xl text-[#f7e9bc] md:text-5xl">{p.name}</h1>
          <div className="mt-3 text-white/60">{p.weight} • {p.category}</div>
          <p className="mt-5 text-base leading-7 text-white/70">{p.description}</p>
          <a className="mt-8 inline-flex rounded-full px-6 py-3 btn-gold transition-transform duration-300 hover:scale-[1.03]" href="https://wa.me/919491549998">
            Inquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
