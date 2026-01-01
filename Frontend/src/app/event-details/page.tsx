import Footer from '@/components/hero/footer'
import CustomHeader from '@/components/hero/header'
import React from 'react'
import EventBanner from '@/components/event-hero/eventBanner'
import Section3 from '@/components/event-hero/second'
import Events from '@/components/hero/events'
import Hero from '@/components/event-hero/hero'
function EventDetails() {
  return (
   <>
   <CustomHeader/>
   <Hero/>
   <EventBanner/>
   <Section3/>
   <Footer/>
   </>
  )
}

export default EventDetails