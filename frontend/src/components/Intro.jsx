import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
const Intro = () => {
    const navigate=useNavigate()
    const handleClick=()=>{
        // navigate('/dashboard')
        navigate('/login')
    }
  return (
    <div className='w-full h-screen'>
        <div className='flex flex-col justify-center items-center h-full'>
            <img src="/Images/wallet.jpeg" alt="wallet" className='h-60 w-60'/>
            <p className='text-3xl mt-2 text-gray-700'>Save Your Money with CashIQ</p>
            <p className='text-lg mt-2.5 text-gray-700'>Your Personal Expense Tracker</p>
            <button type='button' className='mt-6 border-2 border-solid border-emerald-500 bg-purple-900
            text-emerald-400 w-40 p-4 rounded-3xl' onClick={handleClick}><Link to={"/login"}>Get Started</Link></button>
        </div>
    </div>
  )
}

export default Intro