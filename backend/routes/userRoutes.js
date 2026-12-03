const express = require("express")
const router = express.Router();

const { getUser,getuserbyId} = require("../controller/userController")

const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rollmiddleware");



router.get("/getuser",
    authmiddleware,
    authorizedrole("admin"),
    getUser
)

router.get("/getuserbyid",authmiddleware,getuserbyId)
module.exports = router;