const express=require('express')
const { createUser, loginUser,updateUser, deleteUser, expenseController, getexpenseController, delete_expenseController, update_expenseControlller, earningController, getearningController, update_earningController, delete_earningController, financial_overview, getUser } = require('../controllers/userController')
const isUser = require('../middleware/auth')
const router=express.Router()

router.post("/create_user",createUser)
router.post("/login",loginUser)
router.get("/get_user",isUser,getUser)
router.patch("/update_user",isUser,updateUser)
router.delete("/delete_user",isUser,deleteUser)
router.put("/expenses_add",isUser,expenseController)
router.get("/expenses_get",isUser,getexpenseController)
router.delete("/delete_expenses/:id",isUser,delete_expenseController)
router.patch("/expenses_update/:id",isUser,update_expenseControlller)

router.post("/add_earning",isUser, earningController)
router.get("/earnings_get",isUser, getearningController)
router.put("/update_earning/:id",isUser, update_earningController)
router.delete("/delete_earning/:id",isUser, delete_earningController)

router.get("/overview",isUser,financial_overview)
module.exports=router