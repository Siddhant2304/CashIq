import React, { useContext } from "react";
import { cal_context } from "../contexts/cal_expense";
import { useEffect } from "react";
import { BsFillWalletFill } from "react-icons/bs";
import { FaWallet } from "react-icons/fa6";
import { GiReceiveMoney } from "react-icons/gi";
import { useState } from "react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { HiOutlinePlus } from "react-icons/hi2";
import { LuMinus } from "react-icons/lu";
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
const DashBoard = () => {
  const [transaction, setTransaction] = useState([]);
  const [two_month_expenses, settwo_month_expenses] = useState([]);
  const [two_month_earn,settwo_month_earn]=useState([]);
  const [two_month_switch, settwo_month_switch] = useState(false)
  const token = JSON.parse(localStorage.getItem("token"));
  const fetch_transaction = async () => {
    const res1 = await fetch("http://localhost:4003/user/overview", {
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const res2 = await res1.json();
    if (res2.result == "success") {
      setTransaction(res2.full_transaction);
      console.log(res2.full_transaction);
    }
  };
  useEffect(() => {
    fetch_transaction();
  }, []);

  const { expenses_data, earnings_data } = useContext(cal_context);
  const expense_arr = expenses_data.map((ele) => ele.exp_amount || []);
  const earning_arr = earnings_data.map((ele) => ele.earn_amount || []);

  const total_expenses = expense_arr.reduce((prev, next) => prev + next, 0);
  const total_earnings = earning_arr.reduce((prev, next) => prev + next, 0);

  console.log(total_expenses, total_earnings);

  const pie_data = [
    {
      name: "Expenses",
      value: total_expenses,
      color: "oklch(0.73 0.21 147.96)",
    },
    {
      name: "Earnings",
      value: total_earnings,
      color: "oklch(0.58 0.24 28.48)",
    },
  ];

  useEffect(() => {
    if(two_month_switch==false){
    const firstExpense = transaction.find((ele) => ele.type === "expenses");
    if (!firstExpense) return;
    const month = new Date(firstExpense.exp_date).getMonth() + 1;
    console.log(month);

    const last_two_month = month - 2;
    const filter_month_pre = expenses_data.filter((ele) => {
      console.log(ele.exp_date);
      const ele_date = new Date(ele.exp_date).getMonth() + 1;
      console.log(ele_date);
      return month >= ele_date && last_two_month <= ele_date;
    });
    console.log(filter_month_pre);
    settwo_month_expenses(filter_month_pre);
  }
  }, [expenses_data, transaction,two_month_switch]);

  useEffect(()=>{
    if(two_month_switch==true){
    const firstEarning = transaction.find((ele) => ele.type === "earnings");
    console.log(firstEarning)
    if (!firstEarning) return;
    const month = new Date(firstEarning.earn_date).getMonth() + 1;
    console.log(month);

    const last_two_month = month - 2;
    const filter_month_pre = earnings_data.filter((ele) => {
      console.log(ele.earn_date);
      const ele_date = new Date(ele.earn_date).getMonth() + 1;
      console.log(ele_date);
      return month >= ele_date && last_two_month <= ele_date;
    });
    console.log(filter_month_pre);
    settwo_month_earn(filter_month_pre);
  }
  },[earnings_data,transaction,two_month_switch])
  return (
    <div className=" overflow-y-scroll min-h-screen w-full">
      <div className="hidden md:block lg:block ">
        <div className="cards_div w-full flex">
          <div className="card1  w-[35%] h-[100px] shadow-md shadow-gray-600 mt-4 ml-4 flex items-center gap-5 rounded-md md:h-[90px]">
            <div className="card-icon  bg-violet-700 rounded-[50%] h-[90px] w-[90px] flex items-center justify-center mt-3 ml-4 md:h-[45px] md:w-[45px]">
              <BsFillWalletFill className="text-white text-3xl md:text-xl" />
            </div>
            <div className="card-data">
              <div className="card-heading">
                <p className="text-lg text-gray-700 md:text-sm">
                  Total Balance
                </p>
                <p className="text-3xl md:text-[25px]">
                  &#8377; {total_expenses + total_earnings}
                </p>
              </div>
            </div>
          </div>
          <div className="card2 w-[35%] h-[200px] shadow-md shadow-gray-600 mt-4 ml-4 flex items-center gap-5 rounded-md md:h-[90px]">
            <div className="card-icon  bg-amber-500 rounded-[50%] h-[90px] w-[90px] flex items-center justify-center mt-3 ml-4 md:h-[45px] md:w-[45px]">
              <FaWallet className="text-white text-3xl md:text-xl" />
            </div>
            <div className="card-data">
              <div className="card-heading">
                <p className="text-lg text-gray-700 md:text-sm">
                  Total Expense
                </p>
                <p className="text-3xl md:text-[25px]">
                  &#8377; {total_expenses}
                </p>
              </div>
            </div>
          </div>
          <div className="card3 w-[35%] h-[200px] shadow-md shadow-gray-600 mt-4 ml-4 flex items-center gap-5 rounded-md md:h-[90px]">
            <div className="card-icon  bg-red-600 rounded-[50%] h-[90px] w-[90px] flex items-center justify-center mt-3 ml-4 md:h-[45px] md:w-[45px]">
              <GiReceiveMoney className="text-white text-3xl" />
            </div>
            <div className="card-data">
              <div className="card-heading">
                <p className="text-lg text-gray-700 md:text-sm">
                  Total Earning
                </p>
                <p className="text-3xl md:text-[25px]">
                  &#8377; {total_earnings}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-30 items-center">
          <div className="full_transaction h-[400px] mt-10 ml-5 w-[40%] shadow-md shadow-gray-500 overflow-y-scroll rounded-lg">
            <div className="pt-5 pb-1 pl-5 text-gray-800">
              Recent Transaction
            </div>
            {transaction.map((ele) => {
              return (
                <div className="transaction_main_div h-12">
                  <div className="each_transaction_div flex items-center justify-between rounded-md p-5">
                    <div className="flex items-center gap-3 text-gray-800">
                      <div>{ele.icon}</div>
                      <div>{ele.name}</div>
                    </div>
                    <div className="flex items-center">
                      <div>
                        {ele.type == "expenses" ? (
                          <div className="relative">
                            <div className="absolute right-4">
                              <HiOutlinePlus className="text-green-500" />
                            </div>
                            <div className="absoulte">
                              <FaIndianRupeeSign className="text-green-500" />
                            </div>
                          </div>
                        ) : (
                          <div className="relative">
                            <div className="absolute right-4">
                              <LuMinus className="text-red-500" />
                            </div>
                            <div className="absoulte">
                              <FaIndianRupeeSign className="text-red-500" />
                            </div>
                          </div>
                        )}
                      </div>
                      <div
                        className={
                          ele.type == "expenses"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      >
                        {ele.amount}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="PieChart w-[40%] h-[400px] shadow-lg rounded-2xl bg-white mt-8 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pie_data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={100}
                  cornerRadius={6}
                  paddingAngle={2}
                  label={({
                    cx,
                    cy,
                    midAngle,
                    innerRadius,
                    outerRadius,
                    percent,
                    name,
                  }) => {
                    const RADIAN = Math.PI / 180;
                    const radius =
                      innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    return (
                      <text
                        x={x}
                        y={y}
                        fill="#fff"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight="bold"
                        className="p-5"
                      >
                        {name}
                      </text>
                    );
                  }}
                >
                  {pie_data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <text
                  x="50%"
                  y="48%"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={15}
                  fontWeight="bold"
                  fill="#334155"
                >
                  Total: {total_expenses + total_earnings}
                </text>

                <Tooltip
                  formatter={(value, name) => [`${value}`, `${name}`]}
                  contentStyle={{
                    backgroundColor: "#f8fafc",
                    borderRadius: "10px",
                    border: "none",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  align="center"
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", fontWeight: "500" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="two_month_main w-full h-[700px] mt-5">
          <div className="two_month_graph h-[300px] w-full mt-10 mb-10">
            <ResponsiveContainer width="100%" height="100%" className="mt-3">
              
              <BarChart
                data={two_month_switch?two_month_earn:two_month_expenses}
                margin={{
                  top: 5,
                  right: 30,
                  left: 10,
                  bottom: 5,
                }}
                barSize={40}
              >
                <XAxis
                  dataKey={two_month_switch?"earn_name":"exp_name"}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <CartesianGrid strokeDasharray="3 3" />
                <Bar
                  dataKey={two_month_switch?"earn_amount":"exp_amount"}
                  fill="#8884d8"
                  background={{ fill: "#eee" }}
                  
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="h-[50px] flex shadow-lg rounded-md ml-2 mr-2 gap-2">
            <div className="w-[50%]">
              <button className="h-full w-full border-2 border-gray-500 rounded-md" onClick={()=>settwo_month_switch(false)}>
                Two Month Expenses Data
              </button>
            </div>
            <div className="w-[50%]">
              <button className="h-full w-full border-2 border-gray-500 rounded-md" onClick={()=>settwo_month_switch(true)}>
                Two Month Earning Data
              </button>
            </div>
          </div>
          <div className="two_month_data h-[350px] ml-2 mr-2">
            {
              two_month_switch &&
              two_month_earn.map((ele) => {
              return (
                <div className="each_main_div flex justify-between items-center mt-2 h-[60px] shadow-sm shadow-gray-500 rounded-md">
                  <div className="flex items-center ml-3 gap-5">
                    <div className="text-lg">{ele.earn_icon}</div>
                    <div>{ele.earn_name}</div>
                  </div>
                  <div className="flex items-center mr-5">
                    <div className="relative">
                      <div className="absolute right-4">
                        <LuMinus className="text-red-500" />
                      </div>
                      <div className="absoulte">
                        <FaIndianRupeeSign className="text-red-500" />
                      </div>
                    </div>
                    <div>{ele.earn_amount}</div>
                  </div>
                </div>
              );
            })}
            {
              !two_month_switch&&
              two_month_expenses.map((ele) => {
              return (
                <div className="each_main_div flex justify-between items-center mt-2 h-[60px] shadow-sm shadow-gray-500 rounded-md">
                  <div className="flex items-center ml-3 gap-5">
                    <div className="text-lg">{ele.exp_icon}</div>
                    <div>{ele.exp_name}</div>
                  </div>
                  <div className="flex items-center mr-5">
                    <div className="relative">
                      <div className="absolute right-4">
                        <HiOutlinePlus className="text-green-500" />
                      </div>
                      <div className="absoulte">
                        <FaIndianRupeeSign className="text-green-500" />
                      </div>
                    </div>
                    <div>{ele.exp_amount}</div>
                  </div>
                </div>
              );
            })}
          
          </div>
        </div>
      </div>

{/* for sm */}

      <div className="block md:hidden overflow-x-hidden">
        <div className="cards_div w-full flex flex-wrap items-center">
          <div className="card1  w-[45%] h-[100px] shadow-md shadow-gray-600 ml-2 flex items-center gap-5 rounded-md ">
            <div className="card-icon  bg-violet-700 rounded-[50%] h-[45px] w-[50px] flex items-center justify-center mt-3 ml-4">
              <BsFillWalletFill className="text-white text-xl" />
            </div>
            <div className="card-data">
              <div className="card-heading">
                <p className="text-[15px] text-gray-700 ">
                  Total Balance
                </p>
                <p className="text-[15px]">
                  &#8377; {total_expenses + total_earnings}
                </p>
              </div>
            </div>
          </div>

          <div className="card2 w-[45%] h-[100px] shadow-md shadow-gray-600  ml-4 flex items-center gap-5 rounded-md md:h-[90px]">
            <div className="card-icon  bg-amber-500 rounded-[50%] h-[45px] w-[50px] flex items-center justify-center mt-3 ml-4">
              <FaWallet className="text-white text-lg" />
            </div>
            <div className="card-data">
              <div className="card-heading">
                <p className="text-[15px] text-gray-700" >
                  Total Expense
                </p>
                <p className="text-[15px]">
                  &#8377; {total_expenses}
                </p>
              </div>
            </div>
          </div>
          <div className="card3 w-[45%] h-[100px] shadow-md shadow-gray-600 mt-4 ml-2 flex items-center gap-5 rounded-md md:h-[90px]">
            <div className="card-icon  bg-red-600 rounded-[50%] h-[45px] w-[50px] flex items-center justify-center mt-3 ml-4 md:h-[45px] md:w-[45px]">
              <GiReceiveMoney className="text-white text-3xl" />
            </div>
            <div className="card-data">
              <div className="card-heading">
                <p className="text-[15px] text-gray-700 md:text-sm">
                  Total Earning
                </p>
                <p className="text-[15px] md:text-[25px]">
                  &#8377; {total_earnings}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="full_transaction h-[400px] mt-10 m-auto w-[90%] shadow-md shadow-gray-500 overflow-y-scroll rounded-lg">
            <div className="pt-5 pb-1 pl-5 text-gray-800">
              Recent Transaction
            </div>
            {transaction.map((ele) => {
              return (
                <div className="transaction_main_div h-12">
                  <div className="each_transaction_div flex items-center justify-between rounded-md p-5">
                    <div className="flex items-center gap-3 text-gray-800">
                      <div>{ele.icon}</div>
                      <div>{ele.name}</div>
                    </div>
                    <div className="flex items-center">
                      <div>
                        {ele.type == "expenses" ? (
                          <div className="relative">
                            <div className="absolute right-4">
                              <HiOutlinePlus className="text-green-500" />
                            </div>
                            <div className="absoulte">
                              <FaIndianRupeeSign className="text-green-500" />
                            </div>
                          </div>
                        ) : (
                          <div className="relative">
                            <div className="absolute right-4">
                              <LuMinus className="text-red-500" />
                            </div>
                            <div className="absoulte">
                              <FaIndianRupeeSign className="text-red-500" />
                            </div>
                          </div>
                        )}
                      </div>
                      <div
                        className={
                          ele.type == "expenses"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      >
                        {ele.amount}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="PieChart w-[90%] h-[400px] shadow-sm shadow-gray-500 rounded-2xl bg-white mt-8 m-auto p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pie_data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={100}
                  cornerRadius={6}
                  paddingAngle={2}
                  label={({
                    cx,
                    cy,
                    midAngle,
                    innerRadius,
                    outerRadius,
                    percent,
                    name,
                  }) => {
                    const RADIAN = Math.PI / 180;
                    const radius =
                      innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    return (
                      <text
                        x={x}
                        y={y}
                        fill="#fff"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight="bold"
                        className="p-5"
                      >
                        {name}
                      </text>
                    );
                  }}
                >
                  {pie_data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <text
                  x="50%"
                  y="48%"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={15}
                  fontWeight="bold"
                  fill="#334155"
                >
                  Total: {total_expenses + total_earnings}
                </text>

                <Tooltip
                  formatter={(value, name) => [`${value}`, `${name}`]}
                  contentStyle={{
                    backgroundColor: "#f8fafc",
                    borderRadius: "10px",
                    border: "none",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  align="center"
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", fontWeight: "500" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="two_month_main w-full h-[700px] mt-5">
          <div className="two_month_graph h-[400px] w-[97%] mt-10 mb-10 shadow-md shadow-gray-500 m-auto rounded-lg">
            <ResponsiveContainer width="100%" height="100%" className="mt-3">
              
              <BarChart
                data={two_month_switch?two_month_earn:two_month_expenses}
                margin={{
                  top: 50,
                  right: 30,
                  left: 5,
                  bottom: 10,
                }}
                barSize={40}
              >
                <XAxis
                  dataKey={two_month_switch?"earn_name":"exp_name"}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <CartesianGrid strokeDasharray="3 3" />
                <Bar
                  dataKey={two_month_switch?"earn_amount":"exp_amount"}
                  fill="#8884d8"
                  background={{ fill: "#eee" }}
                  
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="h-[50px] flex shadow-lg rounded-md ml-2  gap-2">
            <div className="w-[48%]">
              <button className="h-full w-full border-2 border-gray-500 rounded-md text-sm" onClick={()=>settwo_month_switch(false)}>
                Two Month Expenses Data
              </button>
            </div>
            <div className="w-[48%]">
              <button className="h-full w-full border-2 border-gray-500 rounded-md text-sm" 
              onClick={()=>settwo_month_switch(true)}>
                Two Month Earning Data
              </button>
            </div>
          </div>
          <div className="two_month_data w-[95%] h-[350px] shadow-sm shadow-gray-500 ml-2 mr-2">
            {
              two_month_switch &&
              two_month_earn.map((ele) => {
              return (
                <div className="each_main_div flex justify-between items-center mt-2 h-[60px] shadow-sm shadow-gray-500 rounded-md">
                  <div className="flex items-center ml-3 gap-5">
                    <div className="text-lg">{ele.earn_icon}</div>
                    <div>{ele.earn_name}</div>
                  </div>
                  <div className="flex items-center mr-5">
                    <div className="relative">
                      <div className="absolute right-4">
                        <LuMinus className="text-red-500" />
                      </div>
                      <div className="absoulte">
                        <FaIndianRupeeSign className="text-red-500" />
                      </div>
                    </div>
                    <div>{ele.earn_amount}</div>
                  </div>
                </div>
              );
            })}
            {
              !two_month_switch&&
              two_month_expenses.map((ele) => {
              return (
                <div className="each_main_div flex justify-between items-center mt-2 h-[60px] shadow-sm shadow-gray-500 rounded-md">
                  <div className="flex items-center ml-3 gap-5">
                    <div className="text-lg">{ele.exp_icon}</div>
                    <div>{ele.exp_name}</div>
                  </div>
                  <div className="flex items-center mr-5">
                    <div className="relative">
                      <div className="absolute right-4">
                        <HiOutlinePlus className="text-green-500" />
                      </div>
                      <div className="absoulte">
                        <FaIndianRupeeSign className="text-green-500" />
                      </div>
                    </div>
                    <div>{ele.exp_amount}</div>
                  </div>
                </div>
              );
            })}
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
