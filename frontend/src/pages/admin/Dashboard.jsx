import React, {useEffect, useState} from 'react'
import axios from 'axios'
import {Link} from 'react-router-dom'

export default function AdminDashboard(){
  const [stats,setStats]=useState({total:0,recent:[]})
  useEffect(()=>{ axios.get('/api/admin/stats').then(r=>setStats(r.data)).catch(()=>{}) },[])

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 animate-shimmer">
        <h1 className="font-elegant text-3xl text-[#f7e9bc] md:text-4xl">Admin Dashboard</h1>
        <p className="mt-2 text-white/60">Overview of jewellery inventory and recent uploads.</p>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card rounded-3xl p-5">
          <div className="text-sm uppercase tracking-[0.25em] text-white/45">Total products</div>
          <div className="mt-3 text-4xl font-semibold text-[#f7e9bc]">{stats.total}</div>
        </div>
        <div className="card rounded-3xl p-5 md:col-span-2">
          <div className="text-sm uppercase tracking-[0.25em] text-white/45">Recent uploads</div>
          <ul className="mt-4 space-y-3 text-white/75">
            {stats.recent.map(r=> <li key={r.id} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3"><span>{r.name}</span><span className="text-xs text-white/45">{r.category}</span></li>)}
          </ul>
        </div>
        <div className="card rounded-3xl p-5 md:col-span-3">
          <div className="text-sm uppercase tracking-[0.25em] text-white/45">Quick actions</div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to='/admin/add' className="rounded-full px-4 py-3 btn-gold transition-transform duration-300 hover:scale-[1.03]">Add Product</Link>
            <Link to='/admin/manage' className="rounded-full border border-white/12 bg-white/5 px-4 py-3 text-white/80 transition-all duration-300 hover:border-gold/30 hover:text-[#f7e9bc]">Manage Products</Link>
            <Link to='/admin/slides' className="rounded-full border border-white/12 bg-white/5 px-4 py-3 text-white/80 transition-all duration-300 hover:border-gold/30 hover:text-[#f7e9bc]">Manage Slides</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
