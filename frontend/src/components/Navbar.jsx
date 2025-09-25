import React, { useRef } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { CgProfile } from "react-icons/cg";
import { MdDashboard } from "react-icons/md";
import { GrMoney } from "react-icons/gr";
import { FaReceipt } from "react-icons/fa6";
import { cal_context } from '../contexts/cal_expense';
import { useContext } from 'react';
import { RxHamburgerMenu } from "react-icons/rx";
import gsap from 'gsap'; // <-- import GSAP
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);
import { RxCross1 } from "react-icons/rx";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
    const sliderRef=useRef()
    const { contextSafe } = useGSAP({ scope:sliderRef });
    const sliding=contextSafe(()=>{
        gsap.to(sliderRef.current,
            {x:0,duration:0.6,ease:'power1.in',z:1500 }
        )
    })
    const cancel=contextSafe(()=>{
        gsap.to(sliderRef.current,{
            x:-300,duration:0.6,ease:"power2.inOut",z:1500
        })
    })
    const navigate=useNavigate()
    const _id=JSON.parse(localStorage.getItem("_id_str"))
    const {expenses_data,setexpenses_data,fetch_data,earnings_data,setearnings_data,earn_fetch_data,setToken}=useContext(cal_context)
    const token=JSON.parse(localStorage.getItem("token"))
    const handleLogout=()=>{
        localStorage.removeItem("token")
        setexpenses_data([])
        setearnings_data([])
        localStorage.removeItem("_id_str")
        localStorage.removeItem("token")
        setToken(null)
        navigate("/")
    }
  return (
    <div>
    <div className='hidden md:block'>
    <div className=' w-full h-screen flex'>
        <div className='w-1/5 h-full flex flex-col gap-4 bg-purple-900'>
            <div>
                <Link to={"/profile"}>
                    <FaUserCircle className='h-20 w-20 rounded-[50%] border-gray-700 text-teal-500 ms-8 mt-10'/>
                </Link>
            </div>
            <div className='flex flex-col p-6 gap-4'>
                <div className='flex gap-2 items-center'><MdDashboard className='text-emerald-400 text-lg'/>
                <Link to={"/dashboard"}><p className='text-md text-emerald-400'>DashBoard</p></Link></div>
                <div className='flex gap-2 items-center'><GrMoney className='text-emerald-400 text-lg'/><Link to={"/earn"}><p className='text-md text-emerald-400'>Earnings</p></Link></div>
                <div className='flex gap-2 items-center'><FaReceipt className='text-emerald-400 text-lg font-bold'/><Link to={"/spend"}><p className='text-md text-emerald-400'>Expenses</p></Link></div>
            </div>
            <div>                      
                <button className='w-30 h-10 border-2 border-solid border-emerald-500 bg-purple-900
            text-emerald-400 p-1 rounded-md ms-6' onClick={handleLogout}>Logout</button>
            </div>
        </div>
        <Outlet/>
    </div>
    </div>

    <div className='block md:hidden'>
        <div className='w-full h-8  z-[1000] bg-purple-900 flex items-center gap-35'>
            <RxHamburgerMenu className='ml-4 text-white text-lg'  onClick={sliding}/>
            <div className='text-white'>CashIQ</div>
        </div>
    <div className=' w-full h-screen flex relative overflow-y-scroll'>
        <div id='main_div' ref={sliderRef} className='w-[50%] h-full flex flex-col gap-4 bg-purple-900 absolute z-[900]
        -translate-x-full
        '>
            <div className='mt-3 relative'>
                <RxCross1 className='absolute right-4 z-1200' onClick={cancel}/>
            </div>
            <div>
                <Link to={"/profile"}>
                    <FaUserCircle className='h-20 w-20 rounded-[50%] border-gray-700 text-teal-500 ms-4 mt-3'/>
                </Link>
            </div>
            <div className='flex flex-col p-2 gap-4'>
                <div className='flex gap-2 items-center'><MdDashboard className='text-emerald-400 text-lg'/>
                <Link to={"/dashboard"}><p className='text-md text-emerald-400'>DashBoard</p></Link></div>
                <div className='flex gap-2 items-center'><GrMoney className='text-emerald-400 text-lg'/><Link to={"/earn"}><p className='text-md text-emerald-400'>Earnings</p></Link></div>
                <div className='flex gap-2 items-center'><FaReceipt className='text-emerald-400 text-lg font-bold'/><Link to={"/spend"}><p className='text-md text-emerald-400'>Expenses</p></Link></div>
            </div>
            <div>                      
                <button className='w-28 h-9 border-2 border-solid border-emerald-500 bg-purple-900
            text-emerald-400 p-1 rounded-md ms-2' onClick={handleLogout}>Logout</button>
            </div>
        </div>
        <Outlet/>
    </div>
    </div>
    </div>

  )
}

export default Navbar