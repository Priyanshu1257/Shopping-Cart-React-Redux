import React, { useEffect, useState } from 'react'
import CartItem from '../components/CartItem'
import {useSelector} from 'react-redux'
import { Link } from 'react-router-dom'

const Cart = () => {

  const {cart} = useSelector((state) => state)
  const [totalAmount, setTotalAmount] = useState(0)

  useEffect( () => {
    setTotalAmount( cart.reduce( (acc, curr) => acc + curr.price, 0));
  },[cart])

  return (
    <div className='flex justify-center items-center'>
      {
        cart.length > 0 ? 
        (<div className='flex mt-6 space-x-10'>

          <div>
            {
              cart.map( (item, index) => {
                return <CartItem key={item.id} item={item} itemIndex={index} />
              })
            }
          </div>

          <div className='flex flex-col justify-between mt-6 w-[300px] h-[500px]'>

            <div>
              <div className='text-green-700 font-semibold'
              >Your Cart</div>
              <div className='text-green-700 text-[35px] font-bold uppercase'
              >Summary</div>
              <p className='py-4'>
                <span className='text-gray-600 font-semibold'
                >Total Items: {cart.length}</span>
              </p>
            </div>

            <div>
              <p className='text-gray-600 font-semibold'
              >Total Amount: <span className='text-black font-bold'>${totalAmount}</span></p>
              <button className='bg-green-700 w-full py-2 mt-4 text-white text-lg rounded-md'
              >Checkout Now</button>
            </div>

          </div>
        </div>) :
        (<div className='flex flex-col justify-center items-center h-[100vh] mb-4'>
          <h1 className='text-black text-[25px] font-semibold'
          >Cart Empty</h1>
          <Link to={'/'}>
            <button className='bg-green-600 mt-4 p-2 text-white rounded-md text-md'>
              Shop Now
            </button>
          </Link>
        </div>)
      }
    </div>
  )
}

export default Cart
