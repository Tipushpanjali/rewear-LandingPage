import React from 'react'

function Categories() {
  return (
    <div className='w-full max-w-6x0.8  mx-auto border-2 border-white shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl'>
        <div > 
           
            <div className='ml-5 text-3xl font-bold'>
                <h1>Your Choice!</h1>
            </div>

            <div className='flex flex-col justify-center '>
                <div className='flex flex-row justify-around'>
                    <div className=" transition-transform duration-300 group hover:bg-white hover:outline hover:outline-5 hover:outline-[#B57BA6] m-2  text-black-500 bg-[#B57BA6] p-3 rounded-xl flex justify-center w-full">
                    <h1 className='transition-transform duration-300 group-hover:scale-130'>Office wear</h1>
                    </div>
                    <div className=" transition-transform duration-300 group hover:bg-white hover:outline hover:outline-5 hover:outline-[#B57BA6] group m-2 text-black-500 bg-[#B57BA6] p-3 rounded-xl flex justify-center w-full">
                    <h1 className='transition-transform duration-300 group-hover:scale-130'>Out Wear</h1>
                    </div>
                    <div className=" transition-transform  duration-300 group hover:bg-white hover:outline hover:outline-5 hover:outline-[#B57BA6] group m-2 text-black-500 bg-[#B57BA6] p-3 rounded-xl flex justify-center w-full">
                    <h1 className='transition-transform duration-300 group-hover:scale-130'>Indoor Wear</h1>
                    </div>
                    
                </div>
                 <div className='flex flex-row justify-around'>
                    <div className=" transition-transform duration-300 group hover:bg-white hover:outline hover:outline-5 hover:outline-[#B57BA6] group m-2 text-black-500 bg-[#B57BA6] p-3 rounded-xl flex justify-center w-full">
                    <h1 className='transition-transform duration-300 group-hover:scale-130'>Undergarments</h1>
                    </div>
                    <div className=" transition-transform duration-300 group hover:bg-white hover:outline hover:outline-5 hover:outline-[#B57BA6] group m-2 text-black-500 bg-[#B57BA6] p-3 rounded-xl flex justify-center w-full">
                    <h1 className='transition-transform duration-300 group-hover:scale-130'>Casual</h1>
                    </div>
                    <div className=" transition-transform duration-300 group hover:bg-white hover:outline hover:outline-5 hover:outline-[#B57BA6]  group m-2  text-black-500 bg-[#B57BA6] p-3 rounded-xl flex justify-center w-full">
                    <h1 className='transition-transform duration-300 group-hover:scale-130'>Dresses</h1>
                    </div>
                    
                </div>
                                
            </div>
            
        </div>
    </div>
  )
}

export default Categories