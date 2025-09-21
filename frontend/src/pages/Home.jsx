import React from 'react'
import Hero from '../controllers/Hero.jsx'
import FeaturedDestination from '../controllers/FeaturedDestination.jsx'
import ExclusiveOffers from '../controllers/ExclusiveOffers.jsx'
import Testimonial from '../controllers/Testimonial.jsx'
import NewsLetter from '../controllers/NewsLetter.jsx'


const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedDestination />
      <ExclusiveOffers />
      <Testimonial />
      <NewsLetter />
    </>
  )
}

export default Home