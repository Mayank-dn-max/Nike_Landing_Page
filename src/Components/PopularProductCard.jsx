import React from 'react'
import { star } from '../assets/icons'
 
const PopularProductCard = ({imgURL, name, price}) => {
  return (
    <div className='flex flex-1 flex-col max-sm:w-full'>
      <img src={imgURL} alt={name}  className='w-[280px] h-[280px]'/>
      <div className='empty-8 flex justify-start gap-2.5'>
        <img src={star} alt="rating" width={24} height={24}/>
        <p className='mt-3 text-xl leading-normal font-montserrat text-slate-gray'>(4.5)</p>
      </div>
      <div>
        <h3 className='mt-1 text-2xl font-palanquin font-semibold leading-normal'>{name}</h3>
        <p className='font-2xl leading-normal font-montserrat text-coral-red'>{price}</p>
      </div>
    </div>
  )
}

export default PopularProductCard
