import React, { useEffect,useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashBoard from "./components/DashBoard";
import Earnings from "./components/Earnings";
import Expenses from "./components/Expenses";
import Intro from "./components/Intro";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import { cal_context } from "./contexts/cal_expense";
import Profile from "./components/Profile";

const App=()=>{
    // const _id=JSON.parse(localStorage.getItem("_id_str"))
    // const token=JSON.parse(localStorage.getItem("token"))
    const [token,setToken]=useState(JSON.parse(localStorage.getItem("token")||null))
    const [expenses_data,setexpenses_data]=useState([])
    const [earnings_data, setearnings_data] = useState([])
    const fetch_data=async ()=>{
      const res1=await fetch(`http://localhost:4003/user/expenses_get`,{
        headers:{
          "Authorization":`Bearer ${token}`
        }
      })
      const res2=await res1.json()
      console.log(res2)
      console.log(res2.expenses)
      setexpenses_data(res2.expenses || [])
      localStorage.setItem("expenses",JSON.stringify(expenses_data))
    }
    // useEffect(()=>{
    //   fetch_data()
    // },[])
    useEffect(()=>{
      if(!token)return
      console.log("Running")
      fetch_data()
    },[token])

      const earn_fetch_data = async () => {
        const res1 = await fetch("http://localhost:4003/user/earnings_get", {
          headers: { "Authorization": `Bearer ${token}` }
        })
        const res2 = await res1.json()
        console.log(res2)
        setearnings_data(res2.earnings || [])
      }
    
      useEffect(() => {
        if(!token)return
        earn_fetch_data()
      }, [token])
  return(
    
    <div className="bg-['#f8f8ff']">
      <cal_context.Provider value={{expenses_data,setexpenses_data,fetch_data,earnings_data,setearnings_data,earn_fetch_data,setToken}}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Intro/>}/>
          <Route path="/" element={<Navbar/>}>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/dashboard" element={<DashBoard/>}/>
            <Route path="/earn" element={<Earnings/>}/>
            <Route path="/spend" element={<Expenses/>}/>

          </Route>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
        </Routes>
      </BrowserRouter>
      </cal_context.Provider>
    </div>
  )
}

export default App;