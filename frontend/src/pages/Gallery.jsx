import React, {useEffect, useState} from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'

const CATEGORIES = ['Rings','Chains','Bangles','Necklaces','Earrings','Custom Works']

export default function Gallery(){
  const [items,setItems]=useState([])
  const [q,setQ]=useState('')
  const [category,setCategory]=useState('')

  useEffect(()=>{ load() },[])

  function load(){
    const params = { per_page: 24 }
    if(q) params.q = q
    if(category) params.category = category
    axios.get('/jewellery/', {params}).then(r=>setItems(r.data.items)).catch(()=>{})
  }

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="mb-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)] animate-shimmer">
        <h1 className="font-elegant text-3xl text-[#f7e9bc] md:text-4xl">Jewellery Gallery</h1>
        <p className="mt-2 max-w-2xl text-white/60">Search premium collections and explore handcrafted jewellery by category.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="md:col-span-3">
          <SearchBar value={q} onChange={setQ} onSubmit={load} />
          <div className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map(i=> <ProductCard key={i.id} p={i} />)}
          </div>
        </div>
        <aside className="glass-panel rounded-3xl p-5 text-white/80">
          <h3 className="mb-3 text-lg font-semibold text-[#f7e9bc]">Categories</h3>
          <div className="flex flex-col gap-2">
            <button className={`rounded-2xl border px-4 py-3 text-left transition ${category==='' ? 'border-gold/50 bg-gold/10 text-[#f7e9bc]' : 'border-white/10 bg-white/5 hover:border-gold/30 hover:bg-white/10'}`} onClick={()=>{setCategory(''); load()}}>All</button>
            {CATEGORIES.map(c=> (
              <button
                key={c}
                onClick={()=>{setCategory(c); setQ(''); setTimeout(load,10)}}
                className={`rounded-2xl border px-4 py-3 text-left transition ${category===c ? 'border-gold/50 bg-gold/10 text-[#f7e9bc]' : 'border-white/10 bg-white/5 hover:border-gold/30 hover:bg-white/10'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
