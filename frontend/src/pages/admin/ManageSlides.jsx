import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function ManageSlides(){
  const nav = useNavigate()
  const [slides, setSlides] = useState([])
  const [title, setTitle] = useState('')
  const [sortOrder, setSortOrder] = useState(1)
  const [image, setImage] = useState(null)
  const [error, setError] = useState('')

  function load(){
    axios.get('/slides/').then(r=>setSlides(r.data)).catch(()=>{})
  }

  useEffect(()=>{
    axios.get('/api/admin/stats')
      .then(()=> load())
      .catch((err)=>{
        if (err?.response?.status === 401) {
          setError('Please log in to manage slides.')
          nav('/admin/login')
        }
      })
  }, [nav])

  async function submit(e){
    e.preventDefault()
    const fd = new FormData()
    fd.append('title', title)
    fd.append('sort_order', sortOrder)
    fd.append('is_active', 'true')
    if(image) fd.append('image', image)
    try{
      await axios.post('/slides/', fd)
      setTitle('')
      setSortOrder(1)
      setImage(null)
      load()
    }catch(err){
      if (err?.response?.status === 401) {
        setError('Please log in to upload slides.')
        nav('/admin/login')
        return
      }
      alert('Failed to add slide')
    }
  }

  async function remove(id){
    if(!confirm('Delete slide?')) return
    await axios.delete(`/slides/${id}`)
    load()
  }

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 animate-shimmer">
        <h1 className="font-elegant text-3xl text-[#f7e9bc]">Manage Slideshow</h1>
        <p className="mt-2 text-white/60">Upload delivered items or collection photos for the homepage carousel.</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <form onSubmit={submit} className="card rounded-[2rem] p-6 grid gap-4">
          <h2 className="text-xl text-[#f7e9bc]">Add Slide</h2>
          {error && <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Slide title" className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
          <input type="number" value={sortOrder} onChange={e=>setSortOrder(e.target.value)} placeholder="Sort order" className="rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none placeholder:text-white/35 focus:border-gold/60" />
          <input type="file" onChange={e=>setImage(e.target.files[0])} className="rounded-xl border border-white/10 bg-white/5 p-3 text-white file:mr-4 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-2 file:text-black" />
          <button className="rounded-full px-4 py-3 btn-gold transition-transform duration-300 hover:scale-[1.02]">Upload Slide</button>
        </form>

        <div className="card rounded-[2rem] p-6">
          <h2 className="text-xl text-[#f7e9bc]">Current Slides</h2>
          <div className="mt-4 space-y-4">
            {slides.map(s => (
              <div key={s.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                <img src={s.image_url} alt={s.title} className="h-16 w-16 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-white">{s.title}</div>
                  <div className="text-xs text-white/45">Order {s.sort_order}</div>
                </div>
                <button onClick={()=>remove(s.id)} className="rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-red-200">Delete</button>
              </div>
            ))}
            {!slides.length && <div className="text-white/45">No slides added yet.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
