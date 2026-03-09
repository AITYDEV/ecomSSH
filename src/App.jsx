/* eslint-disable no-unused-vars */

import style from './App.module.css'
import Footer from './components/Footer'
import Header from './components/Header'
import AboutUs from './section/AboutUs'
import Contact from './section/Contact'
import Home from './section/Home'
import Products from './section/Products'
export default function App(){
  return (
    <>
      <Header/>
      <main>
        <Home/>
        <Products/>
        <AboutUs/>
        <Contact />
      </main>
      <Footer/>
    </>
  )
}