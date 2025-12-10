import React from 'react'
import Button from '../Components/button'
import { shoe8 } from '../assets/images'

const SuperQuality = () => {
  return (
    <section id="about-us" className='flex justify-between item-center max-lg:flex-col gap-10 w-full max-container'>
      <div className='flex flex-1 flex-col '>
        <h2 className=' font-palanquin text-4xl font-bold lg:max-w-lg '>
          we provide you 
          <span className='text-coral-red mt-3'> super </span> 
          <span className='text-coral-red mt-3'>Quality </span> Shoes
        </h2>
        <p className='mt-4 lg:max-w-lg info-text'>Ensuring permium comfort and style, Our meticusly crafted shoes is designed to elevste your style and experience to next level, providing you with unmatched quyality and comfort , and a touch of innovation</p>
        <p className='mt-6 lg:max-w-lg info-text'>Our dedocation to details and exellence ensures your satisfaction</p>
        <div className="mt-6">
        <Button  lable="Veiw details" />
        </div>
      </div>
      <div className='flex-1 justify-center item-center'>
        <img src={shoe8} alt="shoe8" width={570} height={522} className='object-contain'/>
      </div>
    </section>
  )
}

export default SuperQuality
