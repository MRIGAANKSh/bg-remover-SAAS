import React from 'react'
import Header from '../components/Header'
import Step from '../components/Step'
import Bgslider from '../components/Bgslider'
import Testimonials from '../components/Testimonials'
import Upload from '../components/Upload'

function Home() {
  return (
    <div>
      <Header/>
      <Step/>
      <Bgslider/>
      <Testimonials/>
      <Upload/>
    </div>
  )
}

export default Home