const NewTask = ({data}) => {
  return (
    <div className='flex-shrink-0 w-[22%] p-5 bg-violet-400 rounded-xl flex flex-col justify-between min-h-[300px]'>
      
      <div>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
          <h4 className='text-sm'>{data.taskDate}</h4>
        </div>

        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>

        <p className='text-sm mt-2'>
          {data.taskDescription}
        </p>
      </div>

      <div className='mt-2'>
        <button className='bg-blue-500 py-1 px-2 text-sm w-full '>Accept Task</button>
      </div>

    </div>
  )
}

export default NewTask
