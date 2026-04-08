import React, { useState } from 'react'


const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const SubmitHandler=(e)=>{
    e.preventDefault();
    handleLogin(email,password)
    
    setEmail("")
    setPassword("")
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emarald-600 p-20'>
        <form onSubmit={ (e)=>{
            SubmitHandler(e)
        }}className='flex flex-col items-center justify-center'>
            <input  value= {email} onChange={ (e)=>{
               setEmail(e.target.value);
            }
                
            }
            required className='border-2 bg-transparent placeholder:text-gray-400 outline-none border-em-600 text-xl py-3 px-5  rounded-full ' type="email" placeholder='Enter Your Email' />
            <input value={password} onChange={(e)=>{
                setPassword(e.target.value);

            }} required className='border-2 bg-transparent placeholder:text-gray-400 outline-none border-em-600 text-xl py-3 px-5 mt-3  rounded-full ' type="password" placeholder='Enter Your Password' />
             <button className='border-none mt-4 text-white bg-emerald-600 placeholder:text-white outline-none border-em-600 text-xl py-3 px-5  rounded-full '>Log In</button>
        </form>
      </div>
    </div>
  )
}

export default Login
