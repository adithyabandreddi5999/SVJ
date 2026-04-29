import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import AddProduct from './pages/admin/AddProduct'
import ManageProducts from './pages/admin/ManageProducts'
import ManageSlides from './pages/admin/ManageSlides'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/gallery' element={<Gallery/>} />
          <Route path='/product/:id' element={<Product/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />

          <Route path='/admin/login' element={<AdminLogin/>} />
          <Route path='/admin' element={<AdminDashboard/>} />
          <Route path='/admin/add' element={<AddProduct/>} />
          <Route path='/admin/manage' element={<ManageProducts/>} />
          <Route path='/admin/slides' element={<ManageSlides/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
