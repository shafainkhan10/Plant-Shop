import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increase, decrease, removeItem } from '../features/cartSlice'
import { Link } from 'react-router-dom'

export default function CartPage(){
  const items = useSelector(s=>s.cart.items)
  const list = Object.values(items)
  const totalCount = list.reduce((a,i)=>a+i.qty,0)
  const totalCost = list.reduce((a,i)=>a+i.qty*i.product.price,0)
  const dispatch = useDispatch()

  return (
    <div className='p-6'>
      <h2 className='text-2xl mb-4'>Shopping Cart</h2>
      <div className='mb-2'>Total items: {totalCount}</div>
      <div className='mb-4'>Total cost: ₹{totalCost.toFixed(2)}</div>

      <div className='space-y-4'>
        {list.length===0 && <div>Your cart is empty. <Link to='/products' className='text-blue-600'>Continue shopping</Link></div>}
        {list.map(it=>(
          <div key={it.product.id} className='flex items-center gap-4 border p-3 rounded'>
            <img src={it.product.img} alt='thumb' className='w-16 h-16 object-cover'/>
            <div className='flex-1'>
              <div className='font-semibold'>{it.product.name}</div>
              <div>Unit price: ₹{it.product.price.toFixed(2)}</div>
            </div>
            <div className='flex items-center gap-2'>
              <button onClick={()=>dispatch(decrease(it.product.id))}>-</button>
              <div>{it.qty}</div>
              <button onClick={()=>dispatch(increase(it.product.id))}>+</button>
            </div>
            <button onClick={()=>dispatch(removeItem(it.product.id))}>Delete</button>
          </div>
        ))}
      </div>

      <div className='mt-6 flex gap-4'>
        <button disabled className='px-4 py-2 border'>Checkout (Coming Soon)</button>
        <Link to='/products' className='px-4 py-2 border'>Continue shopping</Link>
      </div>
    </div>
  )
}