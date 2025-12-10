import React from 'react'
import { reviews } from '../assets/constants'
import ReviewCard from '../Components/ReviewCard'

function CustomerReviews() {
  return (
    <section className='max-container'>
      <h3 className='font-palanquin font-semibold text-4xl text-center'>
      What Our 
      <span className='text-coral-red'> Customers</span> says.
      </h3>
      <p className='info-text text-center m-auto mt-4 max-w-lg'>Hear guenine storys from our satisfied customers about their experience with us.</p>
      <div className='flex justify-evenly item-center mt-24 max-lg:flex-col gap-14'>
          {reviews.map((review) => (
            <ReviewCard 
              key={review.customerName}
              imgURL={review.imgURL}
              customername={review.customerName}
              rating={review.rating}
              feedback={review.feedback}
            />
          ))}
      </div>
    </section>
  )
}

export default CustomerReviews
