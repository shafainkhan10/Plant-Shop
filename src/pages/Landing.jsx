import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      <div className="bg-white/80 p-8 rounded-lg shadow max-w-2xl text-center">
        <h1 className="text-3xl font-bold mb-2">LeafyShop</h1>
        <p className="mb-4">We sell healthy houseplants to brighten your home. Sustainable sourcing, easy care instructions and fast delivery.</p>
        <Link to="/products" className="px-6 py-2 bg-green-600 text-white rounded">Get Started</Link>
      </div>
    </div>
  )
}