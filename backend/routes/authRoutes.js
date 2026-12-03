const express = require("express")
const router = express.Router();

const {registerUser} = require("../controller/authController")
const  {loginUser} = require("../controller/authController")


router.post("/registers",registerUser);
router.post("/loginuser",loginUser);


module.exports = router;