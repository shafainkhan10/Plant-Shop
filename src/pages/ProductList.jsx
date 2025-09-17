import React from 'react'
import plants from '../data/products'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../features/cartSlice'

export default function ProductList(){
  const dispatch = useDispatch()
  const items = useSelector(s => s.cart.items)
  const grouped = plants.reduce((acc,p)=>{(acc[p.category] ||= []).push(p); return acc},{})
  return (
    <div className='p-6'>
      <h2 className='text-2xl mb-4'>Plants</h2>
      {Object.entries(grouped).map(([cat,list])=>(
        <section key={cat} className='mb-6'>
          <h3 className='capitalize mb-2'>{cat}</h3>
          <div className='grid grid-cols-3 gap-4'>
            {list.map(p=>{
              const disabled = !!items[p.id]
              return (
                <div key={p.id} className='border p-3 rounded'>
                  <img src={p.img} alt={p.name} className='w-24 h-24 object-cover'/>
                  <div className='font-semibold'>{p.name}</div>
                  <div>₹{p.price.toFixed(2)}</div>
                  <button disabled={disabled} onClick={()=>dispatch(addToCart(p))} className={`mt-2 px-3 py-1 rounded ${disabled?'opacity-50 cursor-not-allowed':''}`}>
                    {disabled?'Added':'Add to Cart'}
                  </button>
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}