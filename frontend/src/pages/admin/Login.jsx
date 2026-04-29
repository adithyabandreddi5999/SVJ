import React, {useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

export default function AdminLogin(){
  const [u,setU]=useState('')
  const [p,setP]=useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{ await axios.post('/api/admin/login', {username:u,password:p}); nav('/admin') }catch(err){ alert('login failed') }
  }

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-10rem)] items-center justify-center p-6">
      <div className="glass-panel w-full max-w-md rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-shimmer">
        <span className="inline-flex rounded-full border border-gold/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-[#f7e9bc]">Secure Access</span>
        <h1 className="mt-4 font-elegant text-3xl text-[#f7e9bc]">Admin Login</h1>
        <p className="mt-2 text-sm text-white/55">Log in to manage jewellery uploads and completed works.</p>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-3">
          <input placeholder="username" value={u} onChange={e=>setU(e.target.value)} className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
          <input placeholder="password" value={p} onChange={e=>setP(e.target.value)} type="password" className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
          <button className="mt-2 rounded-full px-4 py-3 btn-gold transition-transform duration-300 hover:scale-[1.02]">Login</button>
        </form>
      </div>
    </div>
  )
}
