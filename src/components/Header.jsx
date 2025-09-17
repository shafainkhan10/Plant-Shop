import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header(){
  const items = useSelector(s => s.cart.items)
  const count = Object.values(items).reduce((acc,it)=>acc+it.qty,0)

  return (
    <header className='p-4 shadow flex justify-between items-center'>
      <div className='text-xl font-bold'><Link to='/'>LeafyShop</Link></div>
      <nav className='space-x-4'>
        <Link to='/products'>Products</Link>
        <Link to='/cart' className='ml-4'>Cart</Link>
        <span className='ml-3 inline-flex items-center'>🛒 <span className='ml-1'>{count}</span></span>
      </nav>
    </header>
  )
}