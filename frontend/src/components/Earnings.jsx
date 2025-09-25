import React, { useContext, useEffect, useState } from 'react'
import EarnModal from './EarnModal'
import { IoIosAdd } from "react-icons/io";
import { GoDownload } from "react-icons/go";
import { cal_context } from '../contexts/cal_expense';
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line
} from 'recharts'
import ExcelJs from 'exceljs'
import { saveAs } from 'file-saver';

const Earnings = () => {
  const token = JSON.parse(localStorage.getItem("token"))
  const [earnings_data, setearnings_data] = useState([])
  const [addbtncall, setAddBtnCall] = useState(false)
  const [updatebtncall, setUpdateBtnCall] = useState(false)
  const [callmodal, setCallModal] = useState(false)
  const [earn_id, setearn_id] = useState(null)
  const [demo, setDemo] = useState(null)
  const data = useContext(cal_context)

  const handleDelete = async (del_id) => {
    const res1 = await fetch(`http://localhost:4003/user/delete_earning/${del_id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    })
    const res2 = await res1.json()
    if (res2.result === "success") {
      data.earn_fetch_data()
    }
  }

  const callModal = () => {
    setCallModal(true)
  }

    const download_earning_sheet=async ()=>{
      const workbook=new ExcelJs.Workbook()
      const worksheet=workbook.addWorksheet("Earning_Report")
      worksheet.columns=[
        {header:'Id',key:'_id',width:35},
        {header:'Icon',key:'earn_icon',width:20},
        {header:'Name',key:'earn_name',width:30},
        {header:'Amount',key:'earn_amount',width:10},
        {header:'Date',key:'earn_date',width:20}
      ]
      worksheet.addRows(data.earnings_data.map((ele)=>{
        return {...ele,earn_date:new Date(ele.earn_date).toISOString().split('T')[0]}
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
      saveAs(blob,'Earning.xlsx')
    }

  return (
    <div className="min-h-screen w-full relative z-30 overflow-y-scroll overflow-x-hidden">
      {callmodal &&
        <EarnModal
          callmodal={callmodal}
          addbtncall={addbtncall}
          updatebtncall={updatebtncall}
          setCallModal={setCallModal}
          fetch_data={data.earn_fetch_data}
          demo={demo}
          earn_id={earn_id}
        />
      }

      {/* Chart */}
      <div className="h-[350px] w-full">
        <ResponsiveContainer width={'100%'} height={"100%"}>
          <LineChart data={data.earnings_data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray={"3 3"} stroke="#ddd" />
            <XAxis dataKey={"_id"} tickFormatter={(_id)=>{return data.earnings_data.find((ele)=>ele._id==_id)?.earn_name}} />
            <YAxis />
            <Tooltip   labelFormatter={(_id) => {
            const item = data.earnings_data.find((ele) => ele._id === _id);
            return item ? item.earn_name : "";
            }}/>
            <Legend />
            <Line
              type={'monotone'}
              dataKey={"earn_amount"}
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Controls */}
      <div className="h-1/12 w-full shadow-3xl border-2 border-transparent rounded-md shadow-gray-100 flex gap-10 md:justify-between items-center">
        <div className="ml-3 md:ml-5 text-gray-800">Earnings List</div>
        <div className="flex gap-3 md:gap-6 items-center mr-6">
          <button
            className="flex items-center gap-1 border-2 border-teal-500 px-1 py-1 md:px-3 md:py-2 rounded-md text-gray-800"
            onClick={() => {
              callModal(); setAddBtnCall(true); setUpdateBtnCall(false)
            }}
          >
            <IoIosAdd /> Add Earning
          </button>

          <button className="flex items-center gap-2 border-2 border-teal-500 px-1 py-1 md:px-3 md:py-2 rounded-md text-gray-800" onClick={download_earning_sheet}>
            <GoDownload /> Download
          </button>
        </div>
      </div>

      {/* Data Display */}
      <div id="data_display" className='h-[50%] mt-5 md:mt-2 bg-[#FAF9F6]'>
        <div className="w-full flex items-center gap-6 p-3 text-gray-800 shadow-gray-400 shadow-md rounded-md bg-slate-100">
          <div className="w-[3%] md:w-[3%] text-xl"></div>
          <div className="w-[10%] md:w-[15%]">Name</div>
          <div className="w-[15%] md:w-[15%]">Amount</div>
          <div className="w-[20%] md:w-[15%]">Date</div>
        </div>

        <div className='overflow-y-scroll h-full w-full'>
          {data.earnings_data.map((ele) => (
            <div key={ele._id} className="w-full flex items-center gap-3 md:gap-6 p-3 text-gray-800 shadow-gray-400 shadow-md rounded-md mt-3 bg-white hover:bg-slate-100">
              <div className="w-[5%] md:w-[3%] text-xl">{ele.earn_icon}</div>
              <div className="w-[20%] text-xs md:w-[15%] md:text-sm lg:text-md">{ele.earn_name}</div>
              <div className="w-[8%] text-xs md:w-[15%] md:text-sm lg:text-md">{ele.earn_amount}</div>
              <div className="w-[20%] text-xs md:w-[15%] md:text-sm lg:text-md">
                {new Date(ele.earn_date).toLocaleDateString("en-GB")}
              </div>
              <div className="flex items-center gap-3 md:gap-6">
                <button
                  className="text-gray-800 text-xs px-2 py-1 w-18 md:w-25 rounded-lg md:p-1 border-2 border-teal-300
                   hover:bg-teal-400 hover:text-white"
                  onClick={() => {
                    callModal(); setUpdateBtnCall(true); setAddBtnCall(false);
                    setDemo(ele); setearn_id(ele._id)
                  }}
                >
                  Edit
                </button>
                <button
                  className="text-gray-800 text-xs px-2 py-1 w-18 md:w-25 rounded-lg md:p-1 border-2 border-teal-300
                   hover:bg-teal-400 hover:text-white"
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

export default Earnings
