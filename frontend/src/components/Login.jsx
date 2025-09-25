import React, { useState } from 'react'
import "../css_files/Login.css"
import { FaUserLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link, useNavigate } from 'react-router-dom';
import {useForm} from 'react-hook-form'
import {jwtDecode} from 'jwt-decode'
import { cal_context } from '../contexts/cal_expense';
import { useContext } from 'react';

const Login = () => {
  const navigate=useNavigate()
  const {setToken}=useContext(cal_context)
  const {register,handleSubmit,formState:{
    errors
  }}=useForm()  
  const onSubmit=async (data,e)=>{
    e.preventDefault()
    const res1= await fetch("http://localhost:4003/user/login",{
      method:"post",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(data)
    })
    const res2=await res1.json()
    if(res2.result=="success"){
    console.log(res2.user_data)
    const decode=jwtDecode(res2.user_data)
    console.log(decode)
    const tkn_str=JSON.stringify(res2.user_data)
    const token_data=localStorage.setItem("token",tkn_str)
    setToken(token_data)
    const _id_str=localStorage.setItem("_id_str",JSON.stringify(decode._id))
    console.log(_id_str)
    navigate("/dashboard")
  }
}

  return (
    <div className="min-h-screen flex justify-center items-center w-full bg-gray-900">
  <div className="w-full sm:w-3/4 md:w-2/5 bg-violet-800 border-2 border-white rounded-2xl flex flex-col items-center gap-6 p-6">
    
    <h1 className="mt-4 text-4xl md:text-5xl text-white font-bold">Cash IQ</h1>
    
    <div className="mt-2 text-2xl md:text-3xl text-white flex items-center gap-2">
      <FaUserLock className="inline text-2xl md:text-3xl" /> Login
    </div>

    <form method="post" className="flex flex-col items-center gap-6 mt-6 w-full sm:w-3/4" onSubmit={handleSubmit(onSubmit)}>
      
      {/* Email */}
      <div className="w-full relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl text-teal-500">
          <MdEmail />
        </div>
        <input
          {...register('u_email',{required:"Email is Required"})}
          type="email"
          placeholder="Enter Email"
          className="w-full pl-10 p-2 bg-transparent text-white border-2 border-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>
        {errors.u_email && <p>{errors.u_mail.message}</p>}

      {/* Password */}
      <div className="w-full relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl text-teal-500">
          <RiLockPasswordFill />
        </div>
        <input
          {...register("u_password",{required:"Password is Required",minLength:{
            value:4,
            message:"Password must be atleast 5 characters"
          }})}
          type="password"
          placeholder="Enter Password"
          className="w-full pl-10 p-2 bg-transparent text-white border-2 border-white rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>
        {errors.u_password &&<p>{errors.u_password.message}</p>}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full sm:w-1/2 border-2 border-white bg-violet-700 hover:bg-violet-600 text-white p-2 rounded-lg transition"
      >
        Submit
      </button>
    </form>

    {/* Signup link */}
    <p className="text-white text-lg">
      Are you a new user?{" "}
      <span className="text-teal-500 underline cursor-pointer hover:text-teal-400"
        onClick={()=>{
          navigate("/signup")
        }}
      >
        <Link to={"/signup"}>Sign Up</Link>
      </span>
    </p>
  </div>
</div>

    
  )
}

export default Login