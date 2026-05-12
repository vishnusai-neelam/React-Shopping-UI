

import React, {useState} from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import WomenCollection from '../components/WomenCollection'
import Footer from '../components/Footer'

import {Men, Women} from '../data'

const MainPage = () => {

    const[menFashion, setMenFashion] = useState(Men)
    const[womenFashion, setWomenFashion] = useState(Women)
    
  return (
    <div>
        <Header />
        <Banner />
        <Collections menFashion={menFashion} />
        <WomenCollection womenFashion={womenFashion} />
        <Footer />
    </div>
  )
}

export default MainPage