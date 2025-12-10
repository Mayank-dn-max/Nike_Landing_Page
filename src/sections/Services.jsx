import React from 'react'
import { services } from '../assets/constants'
import ServiceCard from '../Components/ServiceCard'

const Services = () => {
  return (
    <section >
      <div className='max-container flex justify-center item-center flex-wrap gap-9'>
      {services.map((service) => (
        <ServiceCard key={service.label} {...service}/>
      ))}
      </div>
    </section>
  )
}

export default Services
