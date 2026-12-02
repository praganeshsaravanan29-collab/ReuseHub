const express = require("express")
const router = express.Router();

const {registerUser, getUser} = require("../controller/userController")
const  {loginUser} = require("../controller/userController")
const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rollmiddleware");

router.post("/registers",registerUser);
router.post("/loginuser",loginUser);
router.get("/getuser",authmiddleware,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Profile accessed successfully",
        user:req.user
    })
})
router.get("/getuser",
    authmiddleware,
    authorizedrole("admin"),
    getUser
)


module.exports = router;