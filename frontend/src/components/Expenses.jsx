import React, { useEffect, useState,useContext } from 'react'
import Modal from './Modal'
import { cal_context } from '../contexts/cal_expense';
import { IoIosAdd } from "react-icons/io";
import { GoDownload } from "react-icons/go";
import {ResponsiveContainer ,LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line,} from 'recharts'
import DashBoard from './DashBoard';
import ExcelJs from 'exceljs'
import {saveAs} from 'file-saver'

const Expenses = () => {
  const token=JSON.parse(localStorage.getItem("token"))
  const [expenses_data,setexpenses_data]=useState([])
  const [del_id,setdel_id]=useState("")
  const [addbtncall,setAddBtnCall]=useState(false)
  const [updatebtncall,setUpdateBtnCall]=useState(false)
  const [callmodal,setCallModal]=useState(false)
  const [exp_id,setexp_id]=useState(null)
  const [demo,setDemo]=useState(null)
  const [render,setRender]=useState(false)

  const data=useContext(cal_context)
  console.log(data.expenses_data)
  // const fetch_data=async ()=>{
  //   const res1=await fetch("http://localhost:4003/user/expenses_get",{
  //     headers:{
  //       "Authorization":`Bearer ${token}`
  //     }
  //   })
  //   const res2=await res1.json()
  //   console.log(res2)
  //   setexpenses_data(res2.expenses)
  //   localStorage.setItem("expenses",JSON.stringify(expenses_data))
  // }
  useEffect(()=>{
    data.fetch_data()
  },[data.setexpenses_data])

const handleDelete=async (del_id)=>{
    const res1=await fetch(`http://localhost:4003/user/delete_expenses/${del_id}`,{
      method:"delete",
      headers:{
        "Authorization":`Bearer ${token}`
      },
    })
    const res2=await res1.json()
    console.log(res2.result)
      if(res2.result=="success"){
        console.log("Clicked")
        data.fetch_data()
      }
  }

  const callModal=()=>{
    console.log("Called...");
    setCallModal(true)
  }



  const download_expense_sheet=async ()=>{
    const workbook=new ExcelJs.Workbook()
    const worksheet=workbook.addWorksheet("Expenses_Report")
    worksheet.columns=[
      {header:'Id',key:'_id',width:35},
      {header:'Icon',key:'exp_icon',width:20},
      {header:'Name',key:'exp_name',width:30},
      {header:'Amount',key:'exp_amount',width:10},
      {header:'Date',key:'exp_date',width:20}
    ]
    worksheet.addRows(data.expenses_data.map((ele)=>{
      return {...ele,exp_date:new Date(ele.exp_date).toISOString().split('T')[0]}
    }))
   

    worksheet.eachRow((row,rownumber)=>{
      worksheet.getRow(rownumber).font={
        color:{argb:'FF808080'},size:10
      }
      worksheet.getRow(rownumber).alignment={
        horizontal:'center',vertical:'middle',wrapText:true
      }
    })

    worksheet.getRow(1).font={
      color:{argb:'FF800080'},
      size:12,
      bold:true
    }

    worksheet.getRow(1).alignment={
      horizontal:'center',
      vertical:'middle',wrapText:true
    }
    const buffer=await workbook.xlsx.writeBuffer();
    const blob=new Blob([buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
    saveAs(blob,'Expenses.xlsx')
  }
  return (
    <div className="min-h-screen w-full relative z-10 overflow-y-scroll overflow-x-hidden">
  {callmodal && (
    <Modal
      callmodal={callmodal}
      addbtncall={addbtncall}
      updatebtncall={updatebtncall}
      setCallModal={setCallModal}
      setAddBtnCall={setAddBtnCall}
      setUpdateBtnCall={setUpdateBtnCall}
      fetch_data={data.fetch_data}
      demo={demo}
      setDemo={setDemo}
      exp_id={exp_id}
    />
  )}


  <div id="chart" className="h-[350px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data.expenses_data}
        margin={{ top: 20, right: 30, left: 2, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="2 2" stroke="#ddd" />
        <XAxis  dataKey="_id" tickFormatter={(id) => data.expenses_data.find(d => d._id === id)?.exp_name} />
        <YAxis />
        <Tooltip   labelFormatter={(id) => {
        const item = data.expenses_data.find(d => d._id === id);
        return item ? item.exp_name : '';
        }}/>
        <Legend />
        <Line
          type="monotone"
          dataKey="exp_amount"
          stroke="#8884d8"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>

  <div className="h-1/12 w-full shadow-3xl border-2 border-transparent rounded-md shadow-gray-100 flex gap-10 md:justify-between items-center">
    <div className="ml-3 md:ml-5 text-gray-800">Expenses List</div>
    <div className="flex gap-3 md:gap-6 items-center mr-6">
      <button
        className="flex items-center gap-1 border-2 border-teal-500 px-1 py-1 md:px-3 md:py-2 rounded-md text-gray-800"
        onClick={() => {
          callModal();
          setAddBtnCall(true);
          setUpdateBtnCall(false);
        }}
      >
        <IoIosAdd /> Add Expenses
      </button>
      <button className="flex items-center gap-2 border-2 border-teal-500 px-1 py-1 md:px-3 md:py-2 rounded-md text-gray-800"
        onClick={download_expense_sheet}
      >
        <GoDownload /> Download
      </button>
    </div>
  </div>


  <div id="data_display" className='h-[50%] mt-5 md:mt-2  bg-[#FAF9F6]'>
    <div className="w-full flex items-center gap-6 p-3 text-gray-800 shadow-gray-400 shadow-md rounded-md bg-slate-100">
      <div className="w-[3%] md:w-[3%] text-xl"></div>
      <div className="w-[10%] md:w-[15%]">Name</div>
      <div className="w-[15%] md:w-[15%]">Amount</div>
      <div className="w-[20%] md:w-[15%]">Date</div>
    </div>
    
    <div className='overflow-y-scroll  h-full w-full'>
    {data.expenses_data.map((ele) => (
      <div
        key={ele._id}
        className="w-full flex items-center gap-3 md:gap-6 p-3 text-gray-800 shadow-gray-400 shadow-md rounded-md mt-3 bg-white hover:bg-slate-100"
      >
        <div className="w-[5%] md:w-[3%] text-xl">{ele.exp_icon}</div>
        <div className="w-[20%] text-xs md:w-[15%] md:text-sm lg:text-md">{ele.exp_name}</div>
        <div className="w-[8%] text-xs md:w-[15%] md:text-sm lg:text-md">{ele.exp_amount}</div>
        <div className="w-[20%] text-xs md:w-[15%] md:text-sm lg:text-md">
          {new Date(ele.exp_date).toLocaleDateString("en-GB")}
        </div>
        <div className="flex items-center gap-3 md:gap-6">
          <button
            className="text-gray-800 text-xs px-2 py-1 w-18  md:w-25 rounded-lg md:p-1 border-2 border-teal-300
             hover:bg-teal-400 hover:text-white"
            onClick={() => {
              callModal();
              setUpdateBtnCall(true);
              setAddBtnCall(false);
              setDemo(ele);
              setexp_id(ele._id);
            }}
          >
            Edit
          </button>
          <button
            className="text-gray-800 text-xs px-2 py-1 w-18 md:w-25 rounded-lg md:p-1 border-2 border-teal-300 hover:bg-teal-400 hover:text-white"
            onClick={() => handleDelete(ele._id)}
          >
            Delete
          </button>
        </div>
      </div>
    ))}
    </div>
  </div>
</div>

  )
}

export default Expenses