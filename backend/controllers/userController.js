const express=require('express')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const userModel=require('../models/userModel.js')
const { model, default: mongoose } = require('mongoose')
const { findByIdAndUpdate, findOneAndUpdate } = require('../models/userModel.js')

const createUser=async (req,res)=>{
   try{
    const {u_name,u_email,u_password,u_phone,earnings,expenses}=req.body
    console.log(req.body)
    const hashed_password=await bcrypt.hash(u_password,10)
    const data={u_name,u_email,u_password:hashed_password,u_phone,earnings,expenses}
    const created_data=await new userModel(data).save()
    if(created_data){
        res.status(200).json({
            result:"success",
            message:"User Created Sucessfully",
            user_data:data
        })
    }
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }

}

const loginUser=async (req,res)=>{
    try{
    const {u_email,u_password}=req.body
    const getdata=await userModel.findOne({u_email})
        const isemail=u_email===getdata.u_email
        if(!isemail){
            res.status(404).send({
                result:"fail",
                message:"Email is not Found"
            })
        }
        console.log("Email is Matched")
        console.log(u_password,getdata.u_password)
        const isPass=await bcrypt.compare(u_password,getdata.u_password)
        if(!isPass){
            res.status(404).send({
                result:"fail",
                message:"Password is not Matched"
            })
        }
        console.log("Password is Matched")
        const token=await jwt.sign({_id:String(getdata._id),email:getdata.u_email},process.env.SECRETJWTKEY,{expiresIn:"35m"})
        console.log(token)
        if(!token){
            res.status(500).send({
                result:"fail",
                message:"Error is Occurred while genrating token"
            })
        }
        res.status(200).send({
            result:"success",
            message:"Login Successfull",
            user_data:token
        })
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }
}

const getUser=async (req,res)=>{
  try{
    const user_id=req.user._id
    console.log("This is from Profile",user_id)
    const user_data=await userModel.findById(user_id)
    if(user_data){
        res.status(200).json({
            result:"success",
            message:"User Got Sucessfully",
            data:user_data
        })
    
    }
  }
  catch(err){
       res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
  }
}

const updateUser=async (req,res)=>{
    try{
    console.log("data")
    const userdata=req.user
    console.log(userdata)
    const user_id=userdata._id
    console.log(user_id)
    const data=req.body
    const updated_data=await userModel.findByIdAndUpdate(user_id,data,{new:true})
    res.status(200).send({
        result:"success",
        message:"Data is updated Sucessfully",
        user_data:updated_data
    })
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }

}

const deleteUser=async ()=>{
    try{
        const user_id=req.user
        const delete_user=await userModel.findByIdAndDelete(user_id)
        res.status(200).json({
            result:"success",
            message:"Deleted User Succesfully"
        })
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }
}

const expenseController=async (req,res)=>{
    try{
    const user_id=req.user
    const user_data=await userModel.findById(user_id)
    const {exp_name,exp_amount,exp_date,exp_icon}=req.body
    const only_date=new Date(exp_date).toLocaleDateString().slice(0,10)
    const expenses=user_data.expenses
    // const expenses=[...expenses,,{exp_name,exp_amount,exp_date,exp_icon}]
    const update_expense=await userModel.findByIdAndUpdate(user_id,{expenses:[...expenses,{exp_name,exp_amount,exp_date:only_date,exp_icon}]},{new:true})
    if(update_expense){
        res.status(200).json({
            result:"success",
            message:"Expense add Succesfully"
        })
    }
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }
}
const getexpenseController=async (req,res)=>{
    try{
    const user_id=req.user
    console.log(user_id._id)
    const id=req.params.id
    const user_data=await userModel.findById(user_id._id)
    const expenses_data=user_data.expenses
    if(expenses_data){
        res.status(200).json({
            result:"success",
            message:"Expense Succesfully",
            expenses:expenses_data
        })
    }
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }
}

const update_expenseControlller = async (req, res) => {
  try {
    let exp_id = req.params.id; 
    let { exp_name, exp_amount, exp_date, exp_icon } = req.body;
    let user_id = req.user._id;


    const user_data = await userModel.findById(user_id);
    const expen = user_data.expenses;
    const arr_data = expen.find(ele => String(ele._id) === String(exp_id));

    if (!arr_data) {
      return res.status(404).json({
        result: "fail",
        message: "Expense not found"
      });
    }


    const update_expenses = await userModel.findOneAndUpdate(
      { _id: user_id, "expenses._id": exp_id }, 
      {
        $set: {
          "expenses.$.exp_name": exp_name,
          "expenses.$.exp_amount": exp_amount,
          "expenses.$.exp_date": exp_date,
          "expenses.$.exp_icon": exp_icon
        }
      },
      { new: true } 
    );

    res.status(200).json({
      result: "success",
      message: "Update Expense Successfully",
      expenses: update_expenses.expenses
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      result: "fail",
      message: "Error Occurred",
      error: err.message
    });
  }
};

 
const delete_expenseController=async (req,res)=>{
    try{
    let id=req.params.id
    console.log(id)
    let user_id=req.user
    console.log(user_id)
    const user_data=await userModel.findById(user_id)
    console.log(user_data)
    const expenses=user_data.expenses
    console.log(expenses)
    const delete_expense=await userModel.findByIdAndUpdate(user_id,{$pull:{expenses:{_id:id}}},{new:true})
    console.log(delete_expense)
    if(delete_expense){
        res.status(200).send({
           result:"success",
           message:"Expense Data Deleted Succesfully"
        })
    }
    }
    catch(err){
        res.status(500).json({
            result:"fail",
            message:"Error Occurred",
            error:err
        })
        console.log(err)
    }
    
}

// Earnings

const earningController = async (req, res) => {
  try {
    const user_id = req.user
    const user_data = await userModel.findById(user_id)
    const { earn_name, earn_amount, earn_date, earn_icon } = req.body

    const only_date = new Date(earn_date).toLocaleDateString().slice(0, 10)
    const earnings = user_data.earnings

    const update_earning = await userModel.findByIdAndUpdate(
      user_id,
      {
        earnings: [
          ...earnings,
          { earn_name, earn_amount, earn_date: only_date, earn_icon }
        ]
      },
      { new: true }
    )

    if (update_earning) {
      res.status(200).json({
        result: "success",
        message: "Earning added successfully"
      })
    }
  } catch (err) {
    res.status(500).json({
      result: "fail",
      message: "Error occurred",
      error: err 
    })
    console.log(err)
  }
}

// 📥 Get earnings
const getearningController = async (req, res) => {
  try {
    const user_id = req.user
    const user_data = await userModel.findById(user_id)
    const earnings_data = user_data.earnings

    if (earnings_data) {
      res.status(200).json({
        result: "success",
        message: "Earnings fetched successfully",
        earnings: earnings_data
      })
    }
  } catch (err) {
    res.status(500).json({
      result: "fail",
      message: "Error occurred",
      error: err
    })
    console.log(err)
  }
}

// ✏️ Update earning
const update_earningController = async (req, res) => {
  try {
    let earn_id = req.params.id
    let { earn_name, earn_amount, earn_date, earn_icon } = req.body
    let user_id = req.user._id

    const user_data = await userModel.findById(user_id)
    const earn = user_data.earnings.find(ele => String(ele._id) === String(earn_id))

    if (!earn) {
      return res.status(404).json({
        result: "fail",
        message: "Earning not found"
      })
    }

    const update_earning = await userModel.findOneAndUpdate(
      { _id: user_id, "earnings._id": earn_id },
      {
        $set: {
          "earnings.$.earn_name": earn_name,
          "earnings.$.earn_amount": earn_amount,
          "earnings.$.earn_date": earn_date,
          "earnings.$.earn_icon": earn_icon
        }
      },
      { new: true }
    )

    res.status(200).json({
      result: "success",
      message: "Earning updated successfully",
      earnings: update_earning.earnings
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({
      result: "fail",
      message: "Error occurred",
      error: err.message
    })
  }
}

// ❌ Delete earning
const delete_earningController = async (req, res) => {
  try {
    let id = req.params.id
    let user_id = req.user

    const delete_earning = await userModel.findByIdAndUpdate(
      user_id,
      { $pull: { earnings: { _id: id } } },
      { new: true }
    )

    if (delete_earning) {
      res.status(200).send({
        result: "success",
        message: "Earning deleted successfully"
      })
    }
  } catch (err) {
    res.status(500).json({
      result: "fail",
      message: "Error occurred",
      error: err
    })
    console.log(err)
  }
}

const financial_overview=async (req,res)=>{
  try{
  const user_id=req.user._id
  const user_data=await userModel.findById(user_id)
  const expenses=user_data.expenses
  const earnings=user_data.earnings
  let financial_overview=[...expenses.map((ele)=>{return {...ele._doc,type:"expenses",date:ele.exp_date,name:ele.exp_name,icon:ele.exp_icon,amount:ele.exp_amount}}),...earnings.map((ele)=>{return {...ele._doc,type:"earnings",date:ele.earn_date,name:ele.earn_name,icon:ele.earn_icon,amount:ele.earn_amount}})]
  // console.log(financial_overview)  
  const sorted=(a,b)=>new Date(b.date)-new Date(a.date)
  console.log(financial_overview.sort(sorted))
     res.status(200).json({
      result: "success",
      message: "Full transaction",
     full_transaction:financial_overview || []
    })
  }
  catch (err) {
    res.status(500).json({
      result: "fail",
      message: "Error occurred",
      error: err
    })
    console.log(err)
  }

}



module.exports={createUser,loginUser,getUser,updateUser,deleteUser,expenseController,getexpenseController,update_expenseControlller,delete_expenseController,  earningController,getearningController,update_earningController,delete_earningController,financial_overview}