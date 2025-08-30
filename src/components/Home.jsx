import React from 'react'
import Navbar from './Navbar'
import Carousel from './crousel'
import Categories from './categories'
import Products from './products'
import SearchBar from './search'
function Home() {
  return (
    <div>
       
        <div className='mt-5 px-5'>
            <SearchBar/>
        </div>
        <div className='p-5'>
            <Carousel/>
        </div>
        <div className='p-5 '>
            <Categories/>
        </div>
        <div className='p-5'>
            <Products/>
        </div>
    </div>
  )
}

export default Home