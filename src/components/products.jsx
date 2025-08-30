import React from 'react'

function Products() {
  return (
    <div className='mx-auto border-2 border-white shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl'>
       <div className='ml-5 text-3xl font-bold'>
                <h1>New Collections</h1>
            </div>
        <ul
      className="
        flex 
        gap-5
        list-none 
        overflow-x-auto 
        snap-x snap-mandatory 
        scroll-px-[var(--_carousel-edge-buffer)] 
        scrollbar-none 
        py-[var(--_carousel-edge-buffer)] 
        px-[var(--_carousel-edge-buffer)] 
        -my-[var(--_carousel-edge-buffer)] 
        -mx-[var(--_carousel-edge-buffer)]
      
      "
    >
     
      <li className="relative min-w-[300px]  snap-start bg-white h-100 p-2 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl group ">
        <div className=' w-full h-full object-fill rounded-2xl group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]'>
            <img src='src/assets/images/dress1.jpg' className='w-full h-full object-fill rounded-2xl'/>
        </div>
        <div className="flex items-center justify-center absolute inset-0 bg-black opacity-0 group-hover:opacity-40 group-hover:scale-105 transition-opacity duration-300 rounded-2xl">
         <h1 className="align-baseline text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-end px-4">
      Wanna check out?
    </h1>
        </div>
      </li>
      <li className="relative min-w-[300px]  snap-start bg-white h-100 p-2 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl group ">
        <div className=' w-full h-full object-fill rounded-2xl group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]'>
            <img src='src/assets/images/dress2.jpg' className='w-full h-full object-fill rounded-2xl'/>
        </div>
 <div className="flex items-center justify-center absolute inset-0 bg-black opacity-0 group-hover:opacity-40 group-hover:scale-105 transition-opacity duration-300 rounded-2xl">
         <h1 className="align-baseline text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-end px-4">
      Wanna check out?
    </h1>
    </div>
          </li> 
      <li className="relative min-w-[300px]  snap-start bg-white h-100 p-2 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl group ">
        <div className=' w-full h-full object-fill rounded-2xl group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]'>
            <img src='src/assets/images/dress3.jpg' className='w-full h-full object-fill rounded-2xl'/>
        </div>
         <div className="flex items-center justify-center absolute inset-0 bg-black opacity-0 group-hover:opacity-40 group-hover:scale-105 transition-opacity duration-300 rounded-2xl">
         <h1 className="align-baseline text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-end px-4">
      Wanna check out?
    </h1>
    </div>
      </li>
      <li className="relative min-w-[300px]  snap-start bg-white h-100 p-2 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl group ">
        <div className=' w-full h-full object-fill rounded-2xl group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]'>
            <img src='src/assets/images/dress4.jpg' className='w-full h-full object-fill rounded-2xl'/>
        </div>
         <div className="flex items-center justify-center absolute inset-0 bg-black opacity-0 group-hover:opacity-40 group-hover:scale-105 transition-opacity duration-300 rounded-2xl">
         <h1 className="align-baseline text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-end px-4">
      Wanna check out?
    </h1>
    </div>
      </li>
      <li className="relative min-w-[300px]  snap-start bg-white h-100 p-2 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.3)] rounded-2xl group ">
        <div className=' w-full h-full object-fill rounded-2xl group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]'>
            <img src='src/assets/images/dress5.jpeg' className='w-full h-full object-fill rounded-2xl'/>
        </div>
         <div className="flex items-center justify-center absolute inset-0 bg-black opacity-0 group-hover:opacity-40 group-hover:scale-105 transition-opacity duration-300 rounded-2xl">
         <h1 className="align-baseline text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-end px-4">
      Wanna check out?
    </h1>
    </div>
      </li>
    </ul>
    </div>
  )
}

export default Products