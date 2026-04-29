import React from 'react'

export default function SearchBar({value,onChange,onSubmit}){
  return (
    <form onSubmit={(e)=>{e.preventDefault(); onSubmit && onSubmit();}} className="glass-panel flex gap-2 rounded-2xl p-2 shadow-lg">
      <input value={value} onChange={e=>onChange && onChange(e.target.value)} placeholder="Search products..." className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
      <button className="rounded-xl px-5 btn-gold transition-transform duration-300 hover:scale-[1.02]">Search</button>
    </form>
  )
}
