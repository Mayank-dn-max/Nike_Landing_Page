import React from 'react'
import { star } from '../assets/icons'

const ReviewCard = ({imgURL, customername, rating, feedback}) => {
  return (
    <div className='flex justify-center item-center flex-col'>
      <img src={imgURL} alt="customer" className='rounded-full object-center w-[120px] h-[120px]' />
      <p className='mt-6 text-palanquin text-center info-text  '>{feedback}</p>
      <div className='mt-4 flex justify-center item-center gap-4'>
        <img src={star} width={24} height={24}  className='object-contain m-0'/>
        <p className='font-montserrat text-slate-gray'>({rating})</p>
        </div>
        <h3 className='font-palanquin text-3xl text-center font-semibold'>{customername}</h3>
      </div>
  )
}

export default ReviewCard
