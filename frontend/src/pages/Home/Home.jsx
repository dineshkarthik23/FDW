import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  const [category, setCategory] = useState("All")

  return (
    <div>
      <div id="home">
        <Header />
      </div>
      <div id="explore-menu">
        <ExploreMenu category={category} setCategory={setCategory} />
      </div>
      <FoodDisplay category={category} />
      <div id="app-download">
        <AppDownload />
      </div>
      <div id="footer">
        <Footer />
      </div>
    </div>
  )
}

export default Home
