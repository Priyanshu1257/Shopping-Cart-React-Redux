import React from 'react'
import { FcDeleteDatabase } from 'react-icons/fc'
import { useDispatch } from 'react-redux'
import { toast } from 'react-hot-toast';
import { remove } from '../redux/slices/CartSlice';

const CartItem = ({item, itemIndex}) => {

  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success('Item Removed')
  }

  return (
    <div className='border-0 border-b-2 py-4 mt-4 mb-4'>

      <div className='flex justify-between'>

        <div className='h-[180px]'>
          <img src={item.image} className='w-full h-full'/>
        </div>

        <div className='flex flex-col justify-between'>

          <h1 className='text-gray-700 font-semibold text-lg text-left truncate w-40 mt-1'
          >{item.title}</h1>

          <h1 className='w-40 text-gray-700 font-normal text-[12px] text-left'
          >{item.description.split(' ').slice(0,15).join(' ') + '...'}</h1>

          <div className='flex justify-between'>

            <p className='text-green-600 font-semibold'
            >${item.price}</p>
            <div
              onClick={removeFromCart}>
              <FcDeleteDatabase className='text-[25px] '/>
            </div>

          </div>

        </div>

      </div>

      

    </div>
  )
}

export default CartItem
