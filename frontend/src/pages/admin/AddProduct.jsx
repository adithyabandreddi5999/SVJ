import React, {useState} from 'react'
import axios from 'axios'

export default function AddProduct(){
  const [name,setName]=useState('')
  const [weight,setWeight]=useState('')
  const [category,setCategory]=useState('Rings')
  const [desc,setDesc]=useState('')
  const [image,setImage]=useState(null)

  async function submit(e){
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', name)
    fd.append('weight', weight)
    fd.append('category', category)
    fd.append('description', desc)
    if(image) fd.append('image', image)
    try{ await axios.post('/jewellery/', fd); alert('created') }catch(err){ alert('error') }
  }

  return (
    <div className="container mx-auto p-6 md:p-8 max-w-2xl">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 animate-shimmer">
        <h1 className="font-elegant text-3xl text-[#f7e9bc]">Add Jewellery</h1>
        <p className="mt-2 text-white/60">Upload a new jewellery item with image, weight, and category.</p>
      </div>
      <form onSubmit={submit} className="mt-6 grid gap-4 rounded-[2rem] border border-white/10 bg-[#0d0d12]/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
        <input value={weight} onChange={e=>setWeight(e.target.value)} placeholder="Weight" className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
        <select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none focus:border-gold/60">
          <option>Rings</option>
          <option>Chains</option>
          <option>Bangles</option>
          <option>Necklaces</option>
          <option>Earrings</option>
          <option>Custom Works</option>
        </select>
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="min-h-36 rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
        <input type='file' onChange={e=>setImage(e.target.files[0])} className="rounded-xl border border-white/10 bg-white/5 p-3 text-white file:mr-4 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-2 file:text-black" />
        <button className="rounded-full px-4 py-3 btn-gold transition-transform duration-300 hover:scale-[1.02]">Save</button>
      </form>
    </div>
  )
}
