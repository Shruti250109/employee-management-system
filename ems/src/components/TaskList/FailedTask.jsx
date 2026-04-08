import React from 'react'

const FailedTask = () => {
  return (
    <div className='flex-shrink-0 w-[22%] p-5 bg-pink-400 rounded-xl flex flex-col justify-between min-h-[300px]'>
      
      <div>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>High</h3>
          <h4 className='text-sm'>20 Feb 2024</h4>
        </div>

        <h2 className='mt-5 text-2xl font-semibold'>Make Youtube Video</h2>

        <p className='text-sm mt-2'>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Earum nulla eos dolore fugiat autem aspernatur?
        </p>
      </div>

      <div className='mt-2'>
        <button className='bg-red-700 py-1 px-2 text-sm w-full '>Failed</button>
      </div>

    </div>
  )
}

export default FailedTask