import React from 'react'

function Navbar() {
  return (
    <div>
      <div className='flex flex-row justify-between items-center bg-black p-2'>
          <div className='flex flex-row justify-between items-end'>
            <img className='h-13 w-35' src='src/assets/images/logo.jpeg'/>
            
          
          </div>
          <div className='text-white flex flex-row  items-center gap-8'>
            <div>
               <a href='#'>Home</a>
            </div>
            <div>
               <a href='#'>Visit us</a>
            </div>
            <div>
               <a href='#'>Contact</a>
            </div>
            <div>
               <a href='#'>somewhere</a>
            </div>
           
            <div>
              <a href='#'>About</a>
            </div>

            <div>
              <img className='h-10 w-10  ' src='src/assets/images/user.png'/>
            </div>
          </div>
      </div>
      
    </div>
  )
}

export default Navbar