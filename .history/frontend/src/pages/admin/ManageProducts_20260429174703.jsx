import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function ManageProducts(){
  const [items,setItems]=useState([])
  useEffect(()=>{ load() },[])
  function load(){ axios.get('/jewellery/?per_page=100').then(r=>setItems(r.data.items)).catch(()=>{}) }

  function remove(id){ if(!confirm('Delete?')) return; axios.delete(`/jewellery/${id}`).then(load) }

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 animate-shimmer">
        <h1 className="font-elegant text-3xl text-[#f7e9bc]">Manage Jewellery</h1>
        <p className="mt-2 text-white/60">Edit and remove products from the current catalogue.</p>
      </div>
      <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d12]/90 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
        <table className="w-full text-left text-sm text-white/75">
          <thead className="bg-white/5 uppercase tracking-[0.2em] text-white/45">
            <tr><th className="px-4 py-4">Name</th><th className="px-4 py-4">Category</th><th className="px-4 py-4">Weight</th><th className="px-4 py-4"></th></tr>
          </thead>
          <tbody>
          {items.map(i=> (
            <tr key={i.id} className="border-t border-white/8 transition-colors hover:bg-white/5"><td className="px-4 py-4">{i.name}</td><td className="px-4 py-4">{i.category}</td><td className="px-4 py-4">{i.weight}</td><td className="px-4 py-4 text-right"><button onClick={()=>remove(i.id)} className="rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-red-200 transition hover:bg-red-500/20">Delete</button></td></tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
