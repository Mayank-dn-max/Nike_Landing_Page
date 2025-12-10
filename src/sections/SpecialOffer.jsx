import React from 'react'
import { offer } from '../assets/images'
import Button from '../Components/button'
import { arrowRight } from '../assets/icons'

const SpecialOffer = () => {
  return (
    <section className='flex justify-wrap item-center max-xl:flex-col-reverse gap-1 max-container'>
      <div className='flex-1'>
        <img src={offer} width={773} height={687} className='object-contain w-full '/>
      </div>
      <div className='flex flex-1 flex-col '>
        <h2 className=' font-palanquin text-4xl font-bold lg:max-w-lg '>
          <span className='text-coral-red mt-3'> Special </span> Offer
        </h2>
        <p className='mt-4 lg:max-w-lg info-text'>Ensuring permium comfort and style, Our meticusly crafted shoes is designed to elevste your style and experience to next level, providing you with unmatched quyality and comfort , and a touch of innovation</p>
        <p className='mt-6 lg:max-w-lg info-text'>Navigate a realm of possibility desigined to fullfill your unique desires, surpassing the lofiest expectation. Your jusnry with us will be memorble.</p>
        <div className="mt-6 flex flex-wrap gap-4">
        <Button  lable="Shop Now" iconURL={arrowRight}/>
        <Button lable="learn-more" backgroundColor="bg-white" borderColor="border-slate-gray" textColor="text-slate-gray" />
        </div>
        </div>
    </section>
  )
}

export default SpecialOffer
