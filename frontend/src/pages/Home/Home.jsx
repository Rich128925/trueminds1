import React from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import Categories from '../../components/Categories/Categories'
import Layout from '../../components/Layout/Layout'
import Header1 from '../../components/FooterHeader/Header1'
import Footer from '../../components/Footer/Footer'
import AppDownload from '../../components/AppDownload/AppDownload'

const Home = () => {
  return (
    <div>
      <Header/>
      <Categories/>
     <Layout/> 
     <AppDownload/>
     <Header1/>
     {/* <Footer/> */}
    </div>
  )
}

export default Home
